import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Photo } from "@/components/ui/Photo";
import { jobs } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Careers", "How we work at Quantum Tek Systems Inc, open roles, and how to send your resume.", "/careers");

const culture = [
  { title: "Ask early", text: "Questions at the start are cheaper than fixes at the end." },
  { title: "Share the reasons", text: "We write down why a choice was made, so others can build on it." },
  { title: "Review each other", text: "A second look is normal here. It makes the work better." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero title="Do careful work with people who care about it" lead="We look for people who think clearly, explain well, and finish what they start." formation="orbit">
        <ButtonLink href="#roles" arrow>
          See open roles
        </ButtonLink>
      </PageHero>
      <section className="sheet">
        <div className="wrap py-20 lg:py-28">
          <h2 className="h1 reveal text-navy">How we like to work</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Photo name="room" className="aspect-[16/10]" />
            <Photo name="typing" className="aspect-[16/10]" />
          </div>
          <p className="mt-4 text-slate">Stock photos, not our office.</p>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {culture.map((c, i) => (
              <div key={c.title} className="line-grow pt-5" style={{ "--i": i } as React.CSSProperties}>
                <dt className="h2 font-bold text-navy">{c.title}</dt>
                <dd className="mt-3 text-slate">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="roles" className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-28">
          <h2 className="h1 reveal text-navy">Open roles</h2>
          <div className="reveal mt-10">
            {jobs.length === 0 ? (
              <EmptyState headingLevel={3} title="No open roles right now" text={`You can still send your resume to ${site.email}. Tell us what kind of work you want to do.`}>
                <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("Resume for future roles")}`}>Email your resume</ButtonLink>
                <ButtonLink href="/contact?type=careers" variant="outline">
                  Ask a careers question
                </ButtonLink>
              </EmptyState>
            ) : (
              <ul className="grid gap-4">
                {jobs.map((j) => (
                  <li key={j.slug}>
                    <Link href={`/careers/${j.slug}`} className="card card-raised block p-8" data-glow>
                      <span className="h3 block font-bold text-navy">{j.title}</span>
                      <span className="mt-1 block text-slate">
                        {j.location}, {j.type}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
      <CtaBand title="Have a question about working here?" text="Send a message or call. We are happy to answer." type="careers" action="Ask a careers question" />
    </>
  );
}
