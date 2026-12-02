import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/** Logo symbol on white, so the official navy and blue stay unchanged on dark backgrounds. */
export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" onClick={onNavigate} className="flex items-center gap-3 rounded-2xl text-white" aria-label={`${site.name}, home`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-white">
        <Image src="/brand/mark.svg" alt="" width={30} height={33} unoptimized priority />
      </span>
      <span className="text-[1.0625rem] leading-[1.15] font-extrabold tracking-[-0.02em]">
        Quantum Tek
        <span className="block font-semibold text-fog">Systems</span>
      </span>
    </Link>
  );
}
