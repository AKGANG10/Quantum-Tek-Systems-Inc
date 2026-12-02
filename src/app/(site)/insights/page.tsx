import { ArticleBrowser } from "@/components/sections/ArticleBrowser";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { articles } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Insights", "Clear writing on software, cloud, data, AI, and security from Quantum Tek Systems Inc.", "/insights");

export default function InsightsPage() {
  return (
    <>
      <PageHero title="Insights" lead="Clear writing about building and running technology." formation="orbit" compact />
      <section className="sheet">
        <div className="wrap py-16 lg:py-24">
          <h2 className="sr-only">Articles</h2>
          {articles.length === 0 ? (
            <EmptyState headingLevel={3} title="No articles yet" text="We have not published anything here yet. In the meantime, see our services or ask us a question.">
              <ButtonLink href="/services" variant="outline">
                Explore services
              </ButtonLink>
              <ButtonLink href="/contact?type=general" variant="outline">
                Ask a question
              </ButtonLink>
            </EmptyState>
          ) : (
            <ArticleBrowser items={articles} />
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
