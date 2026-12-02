/** Contact form rules. The browser and the server both use this file, so they always agree. */
export const inquiryTypes = [
  { value: "consultation", label: "Request a consultation" },
  { value: "project", label: "Discuss a project" },
  { value: "services", label: "Ask about a service" },
  { value: "careers", label: "Careers" },
  { value: "general", label: "General question" },
] as const;

export const limits = { name: 100, company: 120, email: 254, phone: 30, project: 300, messageMin: 20, message: 4000 } as const;

export type ContactField = "name" | "company" | "email" | "phone" | "type" | "project" | "message";
export type ContactData = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const PHONE = /^[+()\d\s.\-x]{7,}$/i;

// Control characters are removed so a value can never add extra email headers.
const clean = (value: unknown, multiline = false) => {
  if (typeof value !== "string") return "";
  const text = value.normalize("NFC").replace(/\r\n?/g, "\n");
  return text.replace(/\p{Cc}/gu, (c) => (multiline && c === "\n" ? c : " ")).trim();
};

export function validateContact(input: Record<string, unknown>): { data: ContactData; errors: ContactErrors; ok: boolean } {
  const data: ContactData = {
    name: clean(input.name),
    company: clean(input.company),
    email: clean(input.email),
    phone: clean(input.phone),
    type: clean(input.type),
    project: clean(input.project),
    message: clean(input.message, true),
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;

  if (data.company.length > limits.company) errors.company = `Use ${limits.company} characters or fewer.`;

  if (!data.email) errors.email = "Enter your email address.";
  else if (data.email.length > limits.email || !EMAIL.test(data.email)) errors.email = "Enter an email address like name@example.com.";

  if (data.phone && (data.phone.length > limits.phone || !PHONE.test(data.phone)))
    errors.phone = "Enter a phone number using digits, or leave this empty.";

  if (!inquiryTypes.some((t) => t.value === data.type)) errors.type = "Choose what this is about.";

  if (data.project.length > limits.project) errors.project = `Use ${limits.project} characters or fewer.`;

  if (!data.message) errors.message = "Write a short message.";
  else if (data.message.length < limits.messageMin) errors.message = `Add a little more detail (at least ${limits.messageMin} characters).`;
  else if (data.message.length > limits.message) errors.message = `Use ${limits.message} characters or fewer.`;

  return { data, errors, ok: Object.keys(errors).length === 0 };
}

export const inquiryLabel = (value: string) => inquiryTypes.find((t) => t.value === value)?.label ?? "General question";
