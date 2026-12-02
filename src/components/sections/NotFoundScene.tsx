"use client";

import { useState } from "react";
import { ButtonLink } from "../ui/Button";

/** The 3D blocks start scattered. The button puts them back together. */
export function NotFoundScene() {
  const [fixed, setFixed] = useState(false);
  return (
    <section data-stage={fixed ? "core" : "scatter"} data-stage-x="0.62" data-stage-scale="0.72" className="scene on-dark flex min-h-svh items-center">
      <div className="wrap py-40">
        <div className="lg:max-w-[58%]">
          <p className="text-lg font-semibold text-sky">Error 404</p>
          <h1 className="display mt-4">{fixed ? "Back in one piece." : "This page is not here."}</h1>
          <p className="lead measure mt-6 text-fog" role="status">
            {fixed ? "The blocks are back together, but the page is still missing. Pick a place to go next." : "The link may be old, or the address may have a typo."}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary" onClick={() => setFixed((v) => !v)}>
              {fixed ? "Scatter the blocks" : "Put the blocks together"}
            </button>
            <ButtonLink href="/" variant="ghost">
              Go home
            </ButtonLink>
            <ButtonLink href="/services" variant="ghost">
              Explore services
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
