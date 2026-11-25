"use client";

import { useId, useState, type FormEvent } from "react";
import { isEmail } from "@/lib/validation";
import { site } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "subscribed" }
  | { kind: "error"; message: string };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const fieldId = useId();
  const noteId = useId();

  async function subscribe(event: FormEvent) {
    event.preventDefault();
    if (!isEmail(email)) {
      setStatus({ kind: "error", message: "Enter a valid email address, for example name@example.com." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus({ kind: "subscribed" });
        setEmail("");
        return;
      }
      setStatus({
        kind: "error",
        message:
          response.status === 503
            ? "The mailing list is not open yet. Follow @dudduel.co on Instagram for news from the atelier."
            : "Your address was not saved. Try again, or write to " + site.email + ".",
      });
    } catch {
      setStatus({ kind: "error", message: "No connection. Check your network and try again." });
    }
  }

  if (status.kind === "subscribed") {
    return (
      <p className="t-note mt-8 border-t border-ivory/20 pt-5 text-champagne" role="status">
        Subscribed. Your first letter will arrive with our next collection.
      </p>
    );
  }

  return (
    <form onSubmit={subscribe} noValidate className="mt-8">
      <label htmlFor={fieldId} className="sr-only">
        Email address
      </label>
      <div className="flex items-end gap-6 border-b border-ivory/30 transition-colors focus-within:border-ivory">
        <input
          id={fieldId}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status.kind === "error") setStatus({ kind: "idle" });
          }}
          aria-invalid={status.kind === "error"}
          aria-describedby={status.kind === "error" ? noteId : undefined}
          className="min-w-0 flex-1 bg-transparent py-3 font-display text-[1.3rem] text-ivory placeholder:text-ivory/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="t-label shrink-0 py-4 text-ivory transition-colors hover:text-champagne disabled:opacity-50"
        >
          {status.kind === "sending" ? "Subscribing" : "Subscribe"}
        </button>
      </div>
      {status.kind === "error" ? (
        <p id={noteId} role="alert" className="mt-3 text-[0.8125rem] text-champagne">
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
