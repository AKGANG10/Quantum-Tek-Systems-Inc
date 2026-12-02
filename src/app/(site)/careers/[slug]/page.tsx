import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { jobs } from "@/data/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => jobs.find((j) => j.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params) {
  const j = find((await params).slug);
  return j ? pageMeta(j.title, j.summary, `/careers/${j.slug}`, j.sample ? { robots: { index: false } } : {}) : {};
}

export default async function JobPage({ params }: Params) {
  const j = find((await params).slug);
  if (!j) notFound();
  return (
    <>
      <PageHero title={j.title} lead={`${j.location}, ${j.type}`} formation="orbit" compact />
      <section className="sheet mb-24">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            {j.sample && <p className="mb-4 font-bold text-warn">This is a sample role, not a real opening.</p>}
            <p className="lead text-slate">{j.summary}</p>
            <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`} className="mt-8" arrow>
              Apply by email
            </ButtonLink>
          </div>
          <div className="grid gap-8">
            {[
              ["What you will do", j.duties],
              ["What you will need", j.needs],
            ].map(([title, list]) => (
              <div key={title as string}>
                <h2 className="h2 text-navy">{title as string}</h2>
                <ul className="ticks mt-4 grid gap-2 text-slate">
                  {(list as string[]).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
