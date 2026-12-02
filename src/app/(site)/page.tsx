import { SignalField } from "@/components/art/SignalField";
import { SplitText } from "@/components/motion/SplitText";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustryPicker } from "@/components/sections/IndustryPicker";
import { ProcessStory } from "@/components/sections/ProcessStory";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { ServiceRibbon } from "@/components/sections/ServiceRibbon";
import { StackExplorer } from "@/components/sections/StackExplorer";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Clip } from "@/components/ui/Clip";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { caseStudies } from "@/data/content";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(`${site.name} | IT services and consulting`, site.description, "/");

const statement = "Most technology problems start the same way: systems that do not talk to each other, slow updates, and data people do not trust. We fix the parts, then connect the whole.".split(" ");

const principles: { icon: IconName; title: string; text: string }[] = [
  { icon: "plain", title: "Plain answers", text: "We explain choices and costs in words your whole team can follow." },
  { icon: "lock", title: "Security from day one", text: "We plan who can reach what before we write code." },
  { icon: "test", title: "Tested as we go", text: "Each part is checked when it is built, not only at the end." },
  { icon: "keep", title: "Yours to keep", text: "We write down how the system works, so your team can run it." },
];

export default function HomePage() {
  return (
    <>
      <section data-stage="core" data-stage-x="0.6" data-stage-y="0.02" data-stage-scale="1" data-stage-ys="-0.66" data-stage-scales="0.52" data-stage-dims="0.95" className="scene on-dark flex min-h-svh flex-col">
        <SignalField />
        <div className="wrap relative flex flex-1 items-start pt-32 pb-[42svh] sm:pt-40 lg:items-center lg:pt-32 lg:pb-16">
          <div className="lg:max-w-[62%]">
            <p className="rise text-lg font-semibold text-sky">{site.business}</p>
            <h1 className="display mt-5">
              <SplitText text="We engineer the digital systems behind what’s next." from={1} />
            </h1>
            <p className="lead rise measure mt-7 text-fog" style={{ "--i": 6 } as React.CSSProperties}>
              {site.name} helps organizations plan, build, and update the technology they run on.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--i": 8 } as React.CSSProperties}>
              <ButtonLink href="/contact?type=consultation" arrow magnetic>
                Talk to Quantum Tek
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                Explore services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section data-stage="scatter" data-stage-x="0" data-stage-scale="1.2" data-stage-dim="0.5" data-stage-dims="0.25" className="scene on-dark">
        <div className="wrap py-24 lg:py-44">
          <p className="ignite max-w-5xl text-[clamp(1.8rem,1.1rem+3vw,3.6rem)] leading-[1.14] font-bold tracking-[-0.035em]">
            {statement.map((word, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
        <ServiceRibbon />
      </section>

      <section className="sheet">
        <div className="wrap py-20 lg:py-32">
          <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
            <h2 className="h1 max-w-3xl text-navy">What we can help with</h2>
            <ButtonLink href="/services" variant="outline">
              See all services
            </ButtonLink>
          </div>
          <ServiceIndex items={services.map(({ slug, name, summary, layers }) => ({ slug, name, summary, layers }))} />
        </div>
      </section>

      <section className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-32">
          <div className="reveal mb-12 lg:mb-16">
            <h2 className="h1 max-w-4xl text-navy">A digital system has five layers. We look at all of them.</h2>
            <p className="lead measure mt-5 text-slate">A problem you see in one layer often starts in another. Pick a layer to see what is inside.</p>
          </div>
          <StackExplorer />
        </div>
      </section>

      <section className="sheet mt-3">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal max-w-4xl text-navy">From one screen to a whole country, it all has to connect</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            <Clip name="iss" className="aspect-video sm:col-span-2 lg:row-span-2 lg:aspect-auto" />
            <Photo name="servers" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 25vw" />
            <Photo name="code" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 25vw" />
            <Photo name="handshake" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 25vw" />
            <Photo name="typing" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 25vw" />
          </div>
        </div>
      </section>

      <ProcessStory />

      <section className="sheet">
        <div className="wrap py-20 lg:py-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <Art name="network" className="aspect-[16/11]" />
            <div className="reveal">
              <h2 className="h1 text-navy">Different fields, similar problems</h2>
              <p className="lead mt-5 text-slate">Pick a field to see what often goes wrong and where we would start.</p>
            </div>
          </div>
          <div className="mt-14">
            <IndustryPicker items={industries} />
          </div>
        </div>
      </section>

      <section className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal max-w-3xl text-navy">How we work with you</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:mt-16">
            {principles.map((p, i) => (
              <div key={p.title} className="line-grow pt-7" style={{ "--i": i % 2 } as React.CSSProperties}>
                <dt className="h2 font-bold text-navy">
                  <span className="icon-tile icon-draw mb-5 size-14">
                    <Icon name={p.icon} />
                  </span>
                  {p.title}
                </dt>
                <dd className="mt-3 max-w-md text-slate">{p.text}</dd>
              </div>
            ))}
          </dl>
          <div className="reveal mt-20 lg:mt-28">
            {caseStudies.length === 0 ? (
              <EmptyState title="No case studies yet" text="We only publish work after a client agrees to share it. Until then, ask us about experience that fits your project.">
                <ButtonLink href="/contact?type=project" variant="outline">
                  Discuss a project
                </ButtonLink>
              </EmptyState>
            ) : (
              <>
                <h2 className="h1 text-navy">Selected work</h2>
                <ul className="mt-10 grid gap-5 lg:grid-cols-2">
                  {caseStudies.map((c) => (
                    <li key={c.slug} className="card p-8">
                      <p className="text-slate">{c.client}</p>
                      <h3 className="h3 mt-1 text-navy">{c.title}</h3>
                      <p className="mt-3 text-slate">{c.summary}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
