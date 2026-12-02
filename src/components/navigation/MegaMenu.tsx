"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/data/navigation";
import { Icon, isIcon } from "../ui/Icon";
import { Tail } from "../ui/Tail";

/** A normal link plus a small button that opens the menu. Works with mouse, touch, and keyboard. */
export function MegaMenu({ item, active, lit, onLit }: { item: NavItem; active: boolean; lit: boolean; onLit: () => void }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const menu = item.menu!;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (root.current?.contains(document.activeElement)) button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), next ? 90 : 220);
  };

  return (
    <li
      ref={root}
      data-glide={lit ? "on" : undefined}
      onPointerEnter={(e) => {
        onLit();
        hover(true)(e);
      }}
      onFocus={onLit}
      onPointerLeave={hover(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link href={item.href} aria-current={active ? "page" : undefined} className="nav-link !pr-1" onClick={() => setOpen(false)}>
          {item.label}
        </Link>
        <button
          ref={button}
          type="button"
          className="grid h-11 w-8 place-items-center rounded-lg"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${item.label} menu`}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
            <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>
      <div id={id} hidden={!open} className="absolute inset-x-0 top-full pt-3">
        <div className="mega rounded-[28px] border border-[rgb(157_184_255/.28)] bg-[#03154f] p-7 text-white shadow-[0_40px_80px_-30px_rgb(0_8_40/.9)]">
          <p className="text-fog">{menu.title}</p>
          <ul className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-3">
            {menu.items.map((m, i) => {
              const icon = m.href.split(/[/#]/).pop()!;
              return (
                <li key={m.href} className="mega-item" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={m.href} onClick={() => setOpen(false)} className="mega-link group">
                    {isIcon(icon) && (
                      <span className="icon-tile icon-tile-dark size-11">
                        <Icon name={icon} className="size-6" />
                      </span>
                    )}
                    <span>
                      <span className="block font-bold">{m.label}</span>
                      <span className="mt-0.5 block text-[0.9375rem] leading-snug text-fog">{m.detail}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={item.href} onClick={() => setOpen(false)} className="link mt-4 ml-4">
            {menu.allLabel}
            <Tail />
          </Link>
        </div>
      </div>
    </li>
  );
}
