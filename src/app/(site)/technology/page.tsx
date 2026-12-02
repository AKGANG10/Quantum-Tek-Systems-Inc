import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { StackExplorer } from "@/components/sections/StackExplorer";
import { TechnologyConstellation } from "@/components/sections/TechnologyConstellation";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Clip } from "@/components/ui/Clip";
import { techGroups, technologies } from "@/data/technologies";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Technology", "See how software, cloud, data, AI, and security connect inside one working system.", "/technology");

export default function TechnologyPage() {
  return (
    <>
      <PageHero title="See how the parts connect" lead="A digital system is many small parts that depend on each other. This page maps them." formation="network">
        <ButtonLink href="#map" arrow>
          Explore capabilities
        </ButtonLink>
      </PageHero>

      <section id="map" data-stage="network" data-stage-dim="0.18" data-stage-dims="0.15" className="scene">
        <div className="wrap pb-24 lg:pb-36">
          <h2 className="h1 reveal max-w-3xl text-white">Technology map</h2>
          <p className="lead measure mt-5 mb-10 text-fog">Choose a part to see what it does and what it works with.</p>
          <TechnologyConstellation />
        </div>
      </section>

      <section className="sheet">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal max-w-4xl text-navy">One system, five layers</h2>
          <p className="lead measure mt-5 mb-14 text-slate">The map shows the parts. This view shows how they stack up.</p>
          <StackExplorer />
          <Clip name="marble" className="mt-16 aspect-video lg:aspect-[2/1]" />
        </div>
      </section>

      <section className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <Art name="ai" className="aspect-[16/11]" />
            <div className="reveal">
              <h2 className="h1 text-navy">Every part, in plain words</h2>
              <p className="lead mt-5 text-slate">These are capability areas, not a list of products. We choose specific tools with you, based on what you already use.</p>
            </div>
          </div>
          <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((g, i) => (
              <section key={g.id} aria-labelledby={`tech-${g.id}`} className="line-grow pt-5" style={{ "--i": i % 3 } as React.CSSProperties}>
                <h3 id={`tech-${g.id}`} className="h2 text-navy">
                  {g.name}
                </h3>
                <p className="mt-2 text-slate">{g.detail}</p>
                <dl className="mt-5 grid gap-4">
                  {technologies
                    .filter((t) => t.group === g.id)
                    .map((t) => (
                      <div key={t.id}>
                        <dt className="font-bold text-navy">{t.name}</dt>
                        <dd className="text-slate">{t.detail}</dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want this map for your own systems?" text="We can look at what you run today and show how it connects." />
    </>
  );
}
