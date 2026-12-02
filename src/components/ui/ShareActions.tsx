"use client";

import { useState } from "react";

/** Copy the link, or share it by email. */
export function ShareActions({ title }: { title: string }) {
  const [note, setNote] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNote("Link copied.");
    } catch {
      setNote("Could not copy. Copy the address from your browser instead.");
    }
  };
  const email = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`;
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-outline" onClick={copy}>
        Copy link
      </button>
      <button type="button" className="btn btn-outline" onClick={email}>
        Share by email
      </button>
      <p role="status" className="text-slate">
        {note}
      </p>
    </div>
  );
}
