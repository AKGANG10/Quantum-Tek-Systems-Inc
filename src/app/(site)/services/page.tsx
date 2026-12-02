import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services", "Software, cloud, data, AI, consulting, testing, and security. See the service areas of Quantum Tek Systems Inc.", "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Services, from first idea to daily use" lead="Our work is grouped into nine areas. Open one to see the problem it solves and how the work runs." formation="layers">
        <ButtonLink href="/contact?type=services" arrow>
          Ask about a service
        </ButtonLink>
      </PageHero>
      <section className="sheet">
        <div className="wrap py-20 lg:py-32">
          <h2 className="sr-only">All services</h2>
          <ServiceIndex items={services.map(({ slug, name, summary, layers }) => ({ slug, name, summary, layers }))} />
        </div>
      </section>
      <section className="sheet sheet-mist mt-3">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <Art name="cloud" className="aspect-[16/11]" />
          <div className="reveal">
            <h2 className="h1 text-navy">Not sure which one you need?</h2>
            <p className="lead mt-5 text-slate">That is common. Describe the problem in your own words. We will tell you which service fits, or if it is not something we do.</p>
            <ButtonLink href="/contact?type=consultation" className="mt-8" arrow>
              Request a consultation
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="sheet mt-3">
        <div className="wrap py-20 lg:py-28">
          <h2 className="h1 reveal text-navy">Code, systems, and clear plans</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Photo name="programmer" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 33vw" />
            <Photo name="servers" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 33vw" />
            <Photo name="room" className="aspect-[4/3]" sizes="(max-width: 639px) 100vw, 33vw" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
