import Image from "next/image";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Clip } from "@/components/ui/Clip";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About", "Who we are, how we think about technology, and how to contact Quantum Tek Systems Inc in Beaumont, Texas.", "/about");

// Draft wording for the company to confirm or edit.
const values = [
  { title: "Be clear", text: "If we cannot explain a choice simply, we are not ready to recommend it." },
  { title: "Be exact", text: "We check details, because small mistakes in systems grow into large ones." },
  { title: "Be honest", text: "We say what we know, what we do not know, and what could go wrong." },
  { title: "Be useful", text: "We judge work by whether it helps the people who use it." },
];

const mindset: { icon: IconName; title: string; text: string }[] = [
  { icon: "build", title: "Technology", text: "We choose tools because they fit the problem and your team can keep using them. New is not always better." },
  { icon: "test", title: "Quality", text: "We decide what must never break, then test that first and test it often." },
  { icon: "lock", title: "Security", text: "We give each person and system only the access they need, and we review it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="We make complex technology clear, then make it work." lead={`${site.name} is an IT services and consulting company based in ${site.address.city}, Texas.`} formation="orbit">
        <ButtonLink href="/contact?type=general" arrow>
          Contact us
        </ButtonLink>
      </PageHero>

      <section className="sheet">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div className="reveal-left">
            <h2 className="h2 text-navy">Our mission</h2>
            <p className="mt-5 text-[clamp(1.4rem,1.2rem+0.9vw,2rem)] leading-snug font-semibold tracking-[-0.02em] text-navy">
              Help organizations build, update, and run digital systems they can understand and rely on.
            </p>
            <p className="measure mt-6 text-slate">
              Businesses depend on many systems at once. When those systems do not fit together, people lose time and trust. Our work is to find the weak points, explain them, and fix them in the right order.
            </p>
          </div>
          <Art name="boardroom" className="aspect-[16/11]" />
        </div>
      </section>

      <section className="sheet mt-3">
        <div className="wrap py-20 lg:py-28">
          <h2 className="h1 reveal text-navy">Based in Texas, USA</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <Clip name="flags" className="aspect-video lg:col-span-2 lg:row-span-2 lg:aspect-auto" />
            <Photo name="liberty" className="aspect-video" sizes="(max-width: 1023px) 100vw, 33vw" />
            <Photo name="houston" className="aspect-video" sizes="(max-width: 1023px) 100vw, 33vw" />
          </div>
          <p className="mt-4 text-slate">Flags in Detroit, the Statue of Liberty in New York, and the Houston skyline. Our office is in Beaumont, Texas.</p>
        </div>
      </section>

      <section className="sheet sheet-mist mt-3">
        <div className="wrap py-20 lg:py-32">
          <h2 className="h1 reveal text-navy">What guides us</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="line-grow pt-5" style={{ "--i": i % 2 } as React.CSSProperties}>
                <dt className="h2 font-bold text-navy">{v.title}</dt>
                <dd className="mt-3 max-w-md text-slate">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-stage="layers" data-stage-x="0.55" data-stage-scale="0.85" data-stage-dims="0.25" className="scene on-dark">
        <div className="wrap py-24 lg:py-36">
          <h2 className="h1 reveal max-w-3xl">How we think about</h2>
          <div className="mt-12 grid max-w-2xl gap-4">
            {mindset.map((m, i) => (
              <div key={m.title} className="glass reveal-left p-7" data-glow style={{ "--i": i } as React.CSSProperties}>
                <span className="icon-tile icon-tile-dark icon-draw mb-5 size-13">
                  <Icon name={m.icon} />
                </span>
                <h3 className="h3 font-bold">{m.title}</h3>
                <p className="mt-2 text-fog">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-32">
          <Image src="/brand/logo-full.png" alt={`${site.name} logo`} width={1186} height={996} sizes="(max-width: 1023px) 70vw, 24rem" className="pop h-auto w-full max-w-96" />
          <div className="card card-raised reveal-right p-8 sm:p-12" data-glow data-tilt>
            <h2 className="h1 text-navy">Talk to us</h2>
            <p className="mt-6 grid justify-items-start">
              <a className="link min-h-11" href={site.phone.href}>
                {site.phone.display}
              </a>
              <a className="link min-h-11 break-all" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Meet us with a real problem." text="Tell us what you are trying to do. We will say how we would approach it." />
    </>
  );
}
