"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "../navigation/Brand";
import { modules } from "./modules";

export function DashboardSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header
      className="on-dark border-[rgb(157_184_255/.2)] p-4 max-lg:border-b lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:p-6"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex items-center justify-between">
        <Brand />
        <button type="button" className="btn btn-ghost !min-h-11 !px-4 lg:hidden" aria-expanded={open} aria-controls="admin-nav" onClick={() => setOpen((v) => !v)}>
          {open ? "Close menu" : "Menu"}
        </button>
      </div>
      <nav id="admin-nav" aria-label="Dashboard" className={`mt-6 lg:mt-10 lg:block ${open ? "" : "hidden"}`}>
        <ul className="grid gap-1">
          {modules.map((m) => {
            const href = m.slug ? `/admin/${m.slug}` : "/admin";
            return (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className="flex min-h-11 items-center rounded-xl px-4 font-semibold text-white hover:bg-[rgb(157_184_255/.14)] aria-[current=page]:bg-white aria-[current=page]:text-navy">
                  {m.name}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/" className="link mt-6 ml-4 min-h-11">
          Back to the website
        </Link>
      </nav>
    </header>
  );
}
