import { Suspense } from "react";
import { ContactForm, ContactFormWithParams } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact", `Call ${site.phone.display}, email ${site.email}, or send a message to Quantum Tek Systems Inc.`, "/contact");

export default function ContactPage() {
  const a = site.address;
  return (
    <>
      <PageHero title="Tell us what you need" lead="Send a message, call, or email. Use whatever is easiest." formation="core" compact />
      <section className="sheet mb-24">
        <div className="wrap grid gap-14 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:py-24">
          <div className="reveal-left relative rounded-[28px] bg-mist p-6 sm:p-10">
            <h2 className="h2 mb-7 text-navy">Send a message</h2>
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
          <div className="reveal-right grid content-start gap-10">
            <div>
              <h2 className="h3 text-navy">Phone</h2>
              <a href={site.phone.href} className="mt-1 inline-flex min-h-11 items-center text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold tracking-[-0.02em] text-blue hover:underline">
                {site.phone.display}
              </a>
            </div>
            <div>
              <h2 className="h3 text-navy">Email</h2>
              <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-11 items-center text-lg font-bold break-all text-blue hover:underline">
                {site.email}
              </a>
            </div>
            <div>
              <h2 className="h3 text-navy">Office</h2>
              <div className="art on-dark mt-4 text-white">
                <svg viewBox="0 0 400 190" className="block w-full" data-live="off" aria-hidden="true">
                  <defs>
                    <radialGradient id="pin-light" cx="50%" cy="52%" r="50%">
                      <stop offset="0" stopColor="#013dfd" stopOpacity=".9" />
                      <stop offset="1" stopColor="#013dfd" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="400" height="190" fill="url(#pin-light)" />
                  {[34, 62, 94, 130].map((h, i) => (
                    <rect key={h} x={200 - h * 1.3} y={98 - h * 0.62} width={h * 2.6} height={h * 1.24} rx={h * 0.4} fill="none" stroke="#9db8ff" strokeWidth={i === 0 ? 2 : 1} opacity={0.8 - i * 0.18} className="pin-ring" style={{ "--i": i } as React.CSSProperties} />
                  ))}
                  <path className="pin" d="M200 62c-15 0-26 11-26 26 0 19 26 42 26 42s26-23 26-42c0-15-11-26-26-26Z" fill="#fff" />
                  <circle className="pin" cx="200" cy="88" r="10" fill="#013dfd" />
                </svg>
                <address className="border-t border-[rgb(157_184_255/.25)] p-6 text-lg leading-relaxed font-semibold not-italic">
                  {a.street}
                  <br />
                  {a.city}, {a.region} {a.postalCode}
                  <br />
                  USA
                </address>
              </div>
              <ButtonLink href={site.mapUrl} variant="outline" className="mt-4">
                Open in Google Maps
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
