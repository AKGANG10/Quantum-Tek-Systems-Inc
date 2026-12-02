import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ShareActions } from "@/components/ui/ShareActions";
import { articles } from "@/data/content";
import { formatDate } from "@/lib/date";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => articles.find((a) => a.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params) {
  const a = find((await params).slug);
  return a ? pageMeta(a.title, a.summary, `/insights/${a.slug}`, a.sample ? { robots: { index: false } } : {}) : {};
}

export default async function ArticlePage({ params }: Params) {
  const a = find((await params).slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).sort((x) => (x.category === a.category ? -1 : 1)).slice(0, 2);
  return (
    <>
      <PageHero title={a.title} lead={a.summary} formation="orbit" compact />
      <article className="sheet mb-24">
        <div className="wrap py-16 lg:py-24">
          <p className="text-slate">
            {a.sample ? "Sample article. " : ""}
            {a.category}, {formatDate(a.date)}
          </p>
          <div className="measure mt-8 grid gap-6 text-lg">
            {a.body.map((b, i) => (
              <div key={i}>
                {b.heading && <h2 className="h2 mb-3 text-navy">{b.heading}</h2>}
                <p>{b.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <ShareActions title={a.title} />
          </div>
          {related.length > 0 && (
            <div className="mt-16 border-t border-line pt-10">
              <h2 className="h2 text-navy">Related articles</h2>
              <ul className="mt-4">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/insights/${r.slug}`} className="link min-h-11">
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
