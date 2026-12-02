import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, isIcon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Tail } from "@/components/ui/Tail";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Industries", "Common technology problems in healthcare, finance, retail, manufacturing, logistics, and more, and where we would start.", "/industries");

export default function IndustriesPage() {
  return (
    <>
      <PageHero title="Start from the problem in your field" lead="Each field has its own rules and pressures. Here is what often goes wrong, and the first step we would take." formation="network">
        <ButtonLink href="/contact?type=consultation" arrow>
          Request a consultation
        </ButtonLink>
      </PageHero>
      <section className="sheet">
        <div className="wrap py-16 lg:py-24">
          <nav aria-label="Industries on this page">
            <ul className="flex flex-wrap gap-2">
              {industries.map((i) => (
                <li key={i.slug}>
                  <a href={`#${i.slug}`} className="chip" data-ripple>
                    {isIcon(i.slug) && <Icon name={i.slug} className="size-5" />}
                    {i.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Photo name="usnight" className="mt-10 aspect-[16/9] lg:aspect-[21/8]" sizes="100vw" />
          <div className="mt-10">
            {industries.map((i) => (
              <section key={i.slug} id={i.slug} aria-labelledby={`${i.slug}-title`} className="grid gap-8 border-t border-line py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-20">
                <div className="reveal-left">
                  {isIcon(i.slug) && (
                    <span className="icon-tile icon-draw mb-6 size-18">
                      <Icon name={i.slug} className="size-9" />
                    </span>
                  )}
                  <h2 id={`${i.slug}-title`} className="h1 text-navy">
                    {i.name}
                  </h2>
                  <p className="lead measure mt-5 text-slate">{i.intro}</p>
                </div>
                <div className="reveal-right grid gap-7">
                  <div>
                    <h3 className="h3 text-navy">Common problems</h3>
                    <ul className="ticks mt-3 grid gap-2 text-slate">
                      {i.problems.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="h3 text-navy">First step</h3>
                    <p className="mt-3 text-slate">{i.firstStep}</p>
                  </div>
                  <ul className="grid justify-items-start">
                    {i.services.map((slug) => {
                      const s = getService(slug);
                      return (
                        s && (
                          <li key={slug}>
                            <Link href={`/services/${slug}`} className="link min-h-11">
                              {s.name}
                              <Tail />
                            </Link>
                          </li>
                        )
                      );
                    })}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Work in another field?" text="Tell us what you do. Many problems look different but have the same cause." />
    </>
  );
}
