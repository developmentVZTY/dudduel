import { collectionOptions, occasionOptions } from "./content";

/** Shared by the appointment form and the API route, so both agree. */

export type ConsultationRequest = {
  name: string;
  phone: string;
  email: string;
  collection: string;
  occasion: string;
  date: string;
  message: string;
};

export type ConsultationErrors = Partial<Record<keyof ConsultationRequest, string>>;

export const emptyConsultation: ConsultationRequest = {
  name: "",
  phone: "",
  email: "",
  collection: "",
  occasion: "",
  date: "",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(value: string) {
  return EMAIL.test(value.trim());
}

/** Today's date as YYYY-MM-DD in the atelier's time zone. */
export function todayInChennai() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function validateConsultation(input: unknown): {
  data: ConsultationRequest;
  errors: ConsultationErrors;
  valid: boolean;
} {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data: ConsultationRequest = {
    name: text(raw.name),
    phone: text(raw.phone),
    email: text(raw.email),
    collection: text(raw.collection),
    occasion: text(raw.occasion),
    date: text(raw.date),
    message: text(raw.message),
  };
  const errors: ConsultationErrors = {};

  if (data.name.length < 2) errors.name = "Enter your full name.";
  else if (data.name.length > 80) errors.name = "Use 80 characters or fewer.";

  const digits = data.phone.replace(/\D/g, "");
  if (!data.phone) errors.phone = "Enter a phone number we can reach you on.";
  else if (!/^\+?[\d\s().-]+$/.test(data.phone) || digits.length < 10 || digits.length > 15)
    errors.phone = "Enter a valid phone number, for example +91 98765 43210.";

  if (!data.email) errors.email = "Enter your email address.";
  else if (!isEmail(data.email)) errors.email = "Enter a valid email address, for example name@example.com.";

  if (!(collectionOptions as readonly string[]).includes(data.collection))
    errors.collection = "Choose the collection you are interested in.";

  if (!(occasionOptions as readonly string[]).includes(data.occasion))
    errors.occasion = "Choose the occasion.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || Number.isNaN(Date.parse(data.date)))
    errors.date = "Choose a preferred date.";
  else if (data.date < todayInChennai()) errors.date = "Choose today or a later date.";

  if (data.message.length > 1200) errors.message = "Keep your message under 1200 characters.";

  return { data, errors, valid: Object.keys(errors).length === 0 };
}

export function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** The request written out as a message, for WhatsApp and for email. */
export function consultationMessage(data: ConsultationRequest) {
  return [
    "Hello Dudduel Co., I would like to request a private consultation.",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Collection: ${data.collection}`,
    `Occasion: ${data.occasion}`,
    `Preferred date: ${formatDate(data.date)}`,
    data.message ? `Message: ${data.message}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
