"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { ButtonLink } from "../ui/Button";
import { Brand } from "./Brand";

/** Uses the browser's own dialog, which keeps focus inside and closes with Escape. */
export function MobileMenu({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <>
      <button type="button" className="grid size-12 place-items-center rounded-[14px] border border-[rgb(157_184_255/.4)] text-white xl:hidden" aria-haspopup="dialog" aria-label="Open menu" onClick={() => dialog.current?.showModal()}>
        <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
          <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="drawer on-dark fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(26rem,100vw)] max-w-none overflow-y-auto bg-navy p-5 text-white"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex items-center justify-between">
          <Brand onNavigate={close} />
          <button type="button" className="grid size-12 place-items-center rounded-[14px] border border-[rgb(157_184_255/.4)]" aria-label="Close menu" onClick={close}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="m1 1 14 14M15 1 1 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-8">
          <ul className="divide-y divide-[rgb(157_184_255/.22)]">
            {navigation.map((item) => (
              <li key={item.href} className="py-1">
                <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className="flex min-h-13 items-center text-2xl font-bold tracking-[-0.02em] aria-[current=page]:text-cyan">
                  {item.label}
                </Link>
                {item.menu && (
                  <details className="pb-2">
                    <summary className="flex min-h-11 cursor-pointer items-center text-fog">Show all {item.label.toLowerCase()}</summary>
                    <ul>
                      {item.menu.items.map((m) => (
                        <li key={m.href}>
                          <Link href={m.href} onClick={close} className="flex min-h-11 items-center pl-4">
                            {m.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid gap-3">
          <ButtonLink href="/contact?type=consultation" arrow>
            Talk to Quantum Tek
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="ghost">
            Call {site.phone.display}
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
