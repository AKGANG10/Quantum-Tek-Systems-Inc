import { inquiryLabel, type ContactData } from "../validation/contact.ts";

/** SERVER ONLY. Sends contact messages through the EmailJS REST API. The private key never reaches the browser. */
export type EmailResult =
  | { status: "sent" }
  | { status: "not_configured"; missing: string[] }
  | { status: "failed"; reason: string };

type Env = Record<string, string | undefined>;

const REQUIRED = ["EMAILJS_SERVICE_ID", "EMAILJS_TEMPLATE_ID", "EMAILJS_PUBLIC_KEY", "EMAILJS_PRIVATE_KEY"] as const;

export const missingEmailSettings = (env: Env = process.env): string[] => REQUIRED.filter((key) => !env[key]?.trim());

export async function sendContactEmail(
  data: ContactData,
  { env = process.env as Env, fetcher = fetch as typeof fetch } = {},
): Promise<EmailResult> {
  const missing = missingEmailSettings(env);
  if (missing.length) return { status: "not_configured", missing };

  try {
    const response = await fetcher("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        service_id: env.EMAILJS_SERVICE_ID,
        template_id: env.EMAILJS_TEMPLATE_ID,
        user_id: env.EMAILJS_PUBLIC_KEY,
        accessToken: env.EMAILJS_PRIVATE_KEY,
        template_params: {
          to_email: env.CONTACT_TO_EMAIL || "hr@quantumteksystems.com",
          from_name: data.name,
          reply_to: data.email,
          company: data.company || "Not given",
          phone: data.phone || "Not given",
          inquiry_type: inquiryLabel(data.type),
          project: data.project || "Not given",
          message: data.message,
          subject: `Website: ${inquiryLabel(data.type)} from ${data.name}`,
        },
      }),
    });
    if (response.ok) return { status: "sent" };
    const reason = (await response.text()).slice(0, 200);
    return { status: "failed", reason: `EmailJS ${response.status}: ${reason}` };
  } catch (error) {
    return { status: "failed", reason: error instanceof Error ? error.name : "Unknown error" };
  }
}
