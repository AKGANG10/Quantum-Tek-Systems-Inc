import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, limits } from "../src/lib/validation/contact.ts";
import { sendContactEmail } from "../src/lib/email/emailjs.ts";
import { createRateLimiter } from "../src/lib/rate-limit.ts";

const good = { name: "Test Person", company: "", email: "test@example.com", phone: "", type: "project", project: "", message: "We would like to talk about a new system." };
const env = { EMAILJS_SERVICE_ID: "s", EMAILJS_TEMPLATE_ID: "t", EMAILJS_PUBLIC_KEY: "p", EMAILJS_PRIVATE_KEY: "k", CONTACT_TO_EMAIL: "to@example.com" };

test("accepts a valid message", () => {
  assert.equal(validateContact(good).ok, true);
});

test("reports each required field", () => {
  assert.deepEqual(Object.keys(validateContact({}).errors).sort(), ["email", "message", "name", "type"]);
});

test("rejects bad email addresses", () => {
  for (const email of ["no-at", "a@b", "a b@c.com", "a@b.com, c@d.com"]) assert.ok(validateContact({ ...good, email }).errors.email, email);
});

test("checks message length on both ends", () => {
  assert.ok(validateContact({ ...good, message: "short" }).errors.message);
  assert.ok(validateContact({ ...good, message: "x".repeat(limits.message + 1) }).errors.message);
});

test("removes line breaks from single-line fields", () => {
  assert.equal(validateContact({ ...good, name: "A\r\nBcc: x@example.com" }).data.name.includes("\n"), false);
});

test("keeps line breaks in the message", () => {
  assert.ok(validateContact({ ...good, message: "First line is here.\r\nSecond line is here." }).data.message.includes("\n"));
});

test("ignores values that are not text", () => {
  assert.ok(validateContact({ ...good, name: { a: 1 } }).errors.name);
});

test("never claims success when settings are missing", async () => {
  const fetcher = (() => assert.fail("must not call out")) as unknown as typeof fetch;
  const result = await sendContactEmail(validateContact(good).data, { env: { ...env, EMAILJS_TEMPLATE_ID: "" }, fetcher });
  assert.deepEqual(result, { status: "not_configured", missing: ["EMAILJS_TEMPLATE_ID"] });
});

test("sends the right request", async () => {
  let body: Record<string, unknown> = {};
  const fetcher = (async (_url: string, init: RequestInit) => {
    body = JSON.parse(String(init.body));
    return new Response("OK");
  }) as unknown as typeof fetch;
  assert.deepEqual(await sendContactEmail(validateContact(good).data, { env, fetcher }), { status: "sent" });
  assert.equal(body.accessToken, "k");
  assert.equal((body.template_params as Record<string, string>).reply_to, "test@example.com");
});

test("reports provider errors as failures", async () => {
  const fetcher = (async () => new Response("bad", { status: 400 })) as unknown as typeof fetch;
  assert.equal((await sendContactEmail(validateContact(good).data, { env, fetcher })).status, "failed");
});

test("limits repeat sends, then recovers", () => {
  let now = 0;
  const allow = createRateLimiter(2, 1000, () => now);
  assert.deepEqual([allow("a"), allow("a"), allow("a"), allow("b")], [true, true, false, true]);
  now = 1001;
  assert.equal(allow("a"), true);
});
