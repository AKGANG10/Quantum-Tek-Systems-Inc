"use client";

import { ButtonLink } from "@/components/ui/Button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section data-stage="scatter" className="scene on-dark flex min-h-svh items-center">
      <div className="wrap py-40">
        <h1 className="h1">This page did not load.</h1>
        <p className="lead measure mt-6 text-fog">The problem is on our side. Try again, or tell us what you were looking for.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Try again
          </button>
          <ButtonLink href="/contact" variant="ghost">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
