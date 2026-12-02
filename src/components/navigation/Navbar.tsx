"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { useGlider } from "../motion/useGlider";
import { ButtonLink } from "../ui/Button";
import { Brand } from "./Brand";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    // A one-pixel marker at the top of the page tells us when scrolling starts, without a scroll listener.
    const marker = document.getElementById("top-marker");
    if (!marker) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting));
    io.observe(marker);
    return () => io.disconnect();
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const current = navigation.find((n) => isActive(n.href))?.href ?? null;
  const lit = hovered ?? current;
  const bar = useGlider<HTMLDivElement>(lit);

  return (
    <header className="on-dark pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div
        ref={bar}
        data-solid={solid}
        className="site-bar glider glider-nav pointer-events-auto relative mx-auto flex w-[min(100%-1.5rem,84rem)] items-center justify-between gap-4 rounded-[22px] px-3 py-2.5 text-white"
      >
        <Brand />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1" onPointerLeave={() => setHovered(null)} onBlur={() => setHovered(null)}>
            {navigation.map((item) =>
              item.menu ? (
                <MegaMenu key={item.href} item={item} active={isActive(item.href)} lit={lit === item.href} onLit={() => setHovered(item.href)} />
              ) : (
                <li key={item.href} data-glide={lit === item.href ? "on" : undefined} onPointerEnter={() => setHovered(item.href)} onFocus={() => setHovered(item.href)}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/contact?type=consultation" className="max-sm:hidden !min-h-12 !px-5">
            Talk to Quantum Tek
          </ButtonLink>
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
