import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { site } from "@/data/site";

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Image credits", href: "/credits" },
];

export function Footer() {
  const a = site.address;
  return (
    <footer className="sheet !rounded-b-none">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr_1fr_1.1fr] lg:py-20">
        <div>
          <Image src="/brand/logo-full.png" alt={`${site.name} logo`} width={1186} height={996} sizes="220px" className="h-auto w-44 sm:w-52" />
        </div>
        <nav aria-label="Company">
          <h2 className="h3 text-navy">Company</h2>
          <ul className="mt-3">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-10 items-center text-slate hover:text-blue hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="h3 text-navy">Services</h2>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex min-h-10 items-center text-slate hover:text-blue hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="h3 text-navy">Contact</h2>
          <address className="mt-4 grid gap-3 text-slate not-italic">
            <p>
              Ask for <span className="font-bold text-navy">{site.contactName}</span>
            </p>
            <p>
              <a href={site.phone.href} className="inline-flex min-h-10 items-center font-bold text-navy hover:text-blue hover:underline">
                {site.phone.display}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center font-bold break-all text-navy hover:text-blue hover:underline">
                {site.email}
              </a>
            </p>
            <p>
              {a.street}
              <br />
              {a.city}, {a.region} {a.postalCode}
              <br />
              USA
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-[0.9375rem] text-slate">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center hover:text-blue hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
