import { PageHero } from "./PageHero";

type Section = { title: string; text?: string; list?: string[]; children?: React.ReactNode };

/** Simple reading layout for privacy, terms, and accessibility. */
export function LegalPage({ title, lead, draft, sections }: { title: string; lead: string; draft?: string; sections: Section[] }) {
  return (
    <>
      <PageHero title={title} lead={lead} formation="layers" compact />
      <section className="sheet mb-24">
        <div className="wrap py-16 lg:py-24">
          <div className="max-w-3xl">
            {draft && (
              <p className="mb-12 rounded-2xl border-2 border-warn bg-[#fff8ec] p-5 text-ink">
                <strong>Draft. </strong>
                {draft}
              </p>
            )}
            <div className="grid gap-12">
              {sections.map((s) => (
                <section key={s.title}>
                  <h2 className="h2 text-navy">{s.title}</h2>
                  {s.text && <p className="mt-4 text-slate">{s.text}</p>}
                  {s.list && (
                    <ul className="ticks mt-4 grid gap-2 text-slate">
                      {s.list.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                  {s.children}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
