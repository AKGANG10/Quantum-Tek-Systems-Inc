import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { StackDiagram } from "@/components/sections/StackDiagram";
import { Art, type artwork } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { isIcon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Tail } from "@/components/ui/Tail";
import { layers } from "@/data/layers";
import type { PhotoName } from "@/data/media";
import { getService, services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

const art: Partial<Record<string, keyof typeof artwork>> = {
  "cloud-devops": "cloud",
  "security-consulting": "cloud",
  "ai-automation": "ai",
  "data-analytics": "ai",
  "it-consulting": "boardroom",
  "enterprise-technology": "network",
};

const photo: Record<string, PhotoName> = {
  "software-development": "code",
  "cloud-devops": "servers",
  "data-analytics": "usnight",
  "ai-automation": "typing",
  "it-consulting": "handshake",
  "enterprise-technology": "room",
  "application-modernization": "programmer",
  "quality-engineering": "typing",
  "security-consulting": "servers",
};

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params) {
  const service = getService((await params).slug);
  return service ? pageMeta(service.name, service.summary, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const next = services[(services.indexOf(service) + 1) % services.length];
  const picture = art[slug];
  const shot = photo[slug];

  return (
    <>
      <PageHero title={service.name} lead={service.summary} formation="network" icon={isIcon(slug) ? slug : undefined}>
        <ButtonLink href="/contact?type=project" arrow>
          Discuss a project
        </ButtonLink>
        <ButtonLink href="/services" variant="ghost">
          All services
        </ButtonLink>
      </PageHero>

      <section className="sheet">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div className="reveal-left">
            <p className="text-slate">The problem</p>
            <h2 className="h1 mt-1 text-navy">{service.problem.title}</h2>
            <ul className="ticks lead mt-8 grid gap-4 text-slate">
              {service.problem.signs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="reveal-right self-center rounded-[28px] bg-mist p-8 sm:p-12">
            <h2 className="h3 text-navy">Our approach</h2>
            <p className="mt-4 text-[clamp(1.25rem,1.1rem+0.7vw,1.6rem)] leading-snug font-semibold tracking-[-0.015em] text-navy">{service.approach}</p>
          </div>
        </div>
      </section>

      <section className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal text-navy">What this can include</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <dl className="self-start border-t border-line">
            {service.capabilities.map((c) => (
              <div key={c.name} className="reveal grid gap-1 border-b border-line py-6 sm:grid-cols-2 sm:gap-8">
                <dt className="h3 font-bold text-navy">{c.name}</dt>
                <dd className="text-slate">{c.detail}</dd>
              </div>
            ))}
          </dl>
          {shot && <Photo name={shot} className="aspect-[4/3] lg:aspect-auto lg:h-full" sizes="(max-width: 1023px) 100vw, 40vw" />}
          </div>
        </div>
      </section>

      <section className="scene on-dark bg-navy">
        <div className="wrap grid items-center gap-8 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <StackDiagram active={service.layers} />
          <div className="reveal-right">
            <h2 className="h1">Where it fits in your system</h2>
            <ul className="mt-8 grid gap-5">
              {layers
                .filter((l) => service.layers.includes(l.id))
                .map((l) => (
                  <li key={l.id}>
                    <p className="h3 font-bold">{l.name}</p>
                    <p className="text-fog">{l.short}</p>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sheet">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal text-navy">How the work runs</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <li key={p.step} className="line-grow pt-5" style={{ "--i": i } as React.CSSProperties}>
                <p className="text-slate">Step {i + 1}</p>
                <h3 className="h3 mt-1 text-navy">{p.step}</h3>
                <p className="mt-2 text-slate">{p.detail}</p>
              </li>
            ))}
          </ol>
          <div className={`mt-20 grid items-center gap-12 lg:mt-28 lg:gap-20 ${picture ? "lg:grid-cols-2" : ""}`}>
            {picture && <Art name={picture} className="aspect-[16/11]" />}
            <div>
              <h2 className="h2 text-navy">What we aim for</h2>
              <ul className="ticks lead mt-6 grid gap-3 font-semibold text-navy">
                {service.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-20 border-t border-line pt-8">
            <span className="text-slate">Next service: </span>
            <Link href={`/services/${next.slug}`} className="link">
              {next.name}
              <Tail />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand type="project" action="Discuss a project" />
    </>
  );
}
