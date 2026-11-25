"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { collectionOptions, occasionOptions } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import {
  consultationMessage,
  emptyConsultation,
  formatDate,
  todayInChennai,
  validateConsultation,
  type ConsultationErrors,
  type ConsultationRequest,
} from "@/lib/validation";

type Status =
  | { kind: "editing" }
  | { kind: "sending" }
  | { kind: "sent"; delivered: boolean; data: ConsultationRequest }
  | { kind: "failed"; data: ConsultationRequest };

const ORDER: Array<keyof ConsultationRequest> = [
  "name",
  "phone",
  "email",
  "collection",
  "occasion",
  "date",
  "message",
];

export function ConsultationForm() {
  const params = useSearchParams();
  const formId = useId();
  const [values, setValues] = useState<ConsultationRequest>(emptyConsultation);
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const [company, setCompany] = useState(""); // honeypot
  const [today, setToday] = useState<string | undefined>(undefined);
  const result = useRef<HTMLDivElement>(null);

  // Links elsewhere on the site can pre-select a collection or occasion.
  useEffect(() => {
    setToday(todayInChennai());
    const collection = params.get("collection");
    const occasion = params.get("occasion");
    setValues((current) => ({
      ...current,
      collection:
        collection && (collectionOptions as readonly string[]).includes(collection)
          ? collection
          : current.collection,
      occasion:
        occasion && (occasionOptions as readonly string[]).includes(occasion)
          ? occasion
          : current.occasion,
    }));
  }, [params]);

  useEffect(() => {
    if (status.kind === "sent" || status.kind === "failed") result.current?.focus();
  }, [status.kind]);

  const id = (name: string) => `${formId}-${name}`;

  function update(name: keyof ConsultationRequest, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function checkField(name: keyof ConsultationRequest) {
    const { errors: found } = validateConsultation(values);
    setErrors((current) => ({ ...current, [name]: found[name] }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data, errors: found, valid } = validateConsultation(values);
    setErrors(found);
    if (!valid) {
      const first = ORDER.find((name) => found[name]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company }),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; delivered?: boolean; errors?: ConsultationErrors }
        | null;

      if (response.status === 422 && body?.errors) {
        setErrors(body.errors);
        setStatus({ kind: "editing" });
        return;
      }
      if (!response.ok || !body?.ok) throw new Error("Request was not accepted");
      setStatus({ kind: "sent", delivered: Boolean(body.delivered), data });
    } catch {
      setStatus({ kind: "failed", data });
    }
  }

  /* ----------------------------------------------------------- Result */
  if (status.kind === "sent" || status.kind === "failed") {
    const { data } = status;
    const delivered = status.kind === "sent" && status.delivered;
    return (
      <div ref={result} tabIndex={-1} role="status" className="border-t border-espresso pt-10 focus:outline-none">
        <h3 className="t-h2">
          {delivered ? "Request received." : status.kind === "sent" ? "One step left." : "Your request was not sent."}
        </h3>
        <p className="t-lead mt-5 max-w-[36ch] text-charcoal/85">
          {delivered
            ? `Thank you, ${data.name.split(" ")[0]}. The atelier will contact you to confirm a time on or near ${formatDate(data.date)}.`
            : status.kind === "sent"
              ? "Your details are ready. Send them to the atelier on WhatsApp and we will confirm your appointment there."
              : "Something went wrong on our side. Your details are saved below: send them on WhatsApp, or call the atelier."}
        </p>

        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {[
            ["Name", data.name],
            ["Phone", data.phone],
            ["Collection", data.collection],
            ["Occasion", data.occasion],
            ["Preferred date", formatDate(data.date)],
            ["Email", data.email],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-espresso/15 py-4">
              <dt className="t-label text-walnut">{label}</dt>
              <dd className="mt-1 break-words font-display text-[1.3rem] leading-snug">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-6">
          <a
            href={whatsappLink(consultationMessage(data))}
            target="_blank"
            rel="noopener noreferrer"
            className={delivered ? "btn btn-line-dark" : "btn btn-espresso"}
          >
            {delivered ? "Also Send on WhatsApp" : "Send on WhatsApp"}
          </a>
          {!delivered ? (
            <a href={site.phoneHref} className="link-line">
              Call {site.phone}
            </a>
          ) : null}
          <button
            type="button"
            className="link-line"
            onClick={() => {
              setStatus({ kind: "editing" });
              if (delivered) setValues(emptyConsultation);
            }}
          >
            {delivered ? "Make another request" : "Edit my details"}
          </button>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------- Form */
  const sending = status.kind === "sending";

  return (
    <form onSubmit={submit} noValidate aria-busy={sending}>
      <p className="text-[0.8125rem] text-charcoal/70">All fields are required unless marked optional.</p>

      <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
        <Field label="Full name" htmlFor={id("name")} error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            className="field"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            onBlur={() => values.name && checkField("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id("name")}-error` : undefined}
            required
          />
        </Field>

        <Field label="Phone number" htmlFor={id("phone")} error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            className="field"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            onBlur={() => values.phone && checkField("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id("phone")}-error` : undefined}
            required
          />
        </Field>

        <Field label="Email address" htmlFor={id("email")} error={errors.email} className="sm:col-span-2">
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            onBlur={() => values.email && checkField("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id("email")}-error` : undefined}
            required
          />
        </Field>

        <Field label="Interested collection" htmlFor={id("collection")} error={errors.collection}>
          <select
            id={id("collection")}
            name="collection"
            className="field"
            value={values.collection}
            onChange={(event) => update("collection", event.target.value)}
            aria-invalid={Boolean(errors.collection)}
            aria-describedby={errors.collection ? `${id("collection")}-error` : undefined}
            required
          >
            <option value="" disabled>
              Select a collection
            </option>
            {collectionOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>

        <Field label="Occasion" htmlFor={id("occasion")} error={errors.occasion}>
          <select
            id={id("occasion")}
            name="occasion"
            className="field"
            value={values.occasion}
            onChange={(event) => update("occasion", event.target.value)}
            aria-invalid={Boolean(errors.occasion)}
            aria-describedby={errors.occasion ? `${id("occasion")}-error` : undefined}
            required
          >
            <option value="" disabled>
              Select an occasion
            </option>
            {occasionOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>

        <Field
          label="Preferred appointment date"
          htmlFor={id("date")}
          error={errors.date}
          hint={`The atelier is open ${site.hours.days}, ${site.hours.time}.`}
          className="sm:col-span-2"
        >
          <input
            id={id("date")}
            name="date"
            type="date"
            min={today}
            className="field"
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            onBlur={() => values.date && checkField("date")}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={`${id("date")}-hint${errors.date ? ` ${id("date")}-error` : ""}`}
            required
          />
        </Field>

        <Field
          label="Message"
          optional
          htmlFor={id("message")}
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={id("message")}
            name="message"
            rows={4}
            placeholder="Tell us about the occasion, your timeline, or anything you have in mind."
            className="field"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${id("message")}-error` : undefined}
          />
        </Field>

        {/* Left empty by people; filled in by bots. */}
        <div className="hidden" aria-hidden>
          <label htmlFor={id("company")}>Company</label>
          <input
            id={id("company")}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-9 gap-y-5">
        <button type="submit" className="btn btn-espresso" disabled={sending}>
          {sending ? "Sending Your Request" : "Request a Private Consultation"}
        </button>
        <p className="max-w-[16rem] text-[0.8125rem] leading-relaxed text-charcoal/70">
          We use these details only to arrange your appointment. See our{" "}
          <a href="/privacy" className="link-text">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="t-label block text-walnut">
        {label}
        {optional ? <span className="ml-2 normal-case tracking-normal text-charcoal/60">(optional)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${htmlFor}-hint`} className="mt-2 text-[0.8125rem] text-charcoal/70">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-2 text-[0.8125rem] font-medium text-oxblood">
          {error}
        </p>
      ) : null}
    </div>
  );
}
