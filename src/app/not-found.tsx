import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundScene } from "@/components/sections/NotFoundScene";

export const metadata = { title: "Page not found | Quantum Tek Systems", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundScene />
    </SiteShell>
  );
}
