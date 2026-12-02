import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { PointerFX } from "@/components/motion/PointerFX";

export const metadata: Metadata = { title: "Dashboard demo | Quantum Tek Systems", robots: { index: false, follow: false } };

/**
 * Demo only. There is no login here, so it stays off unless ADMIN_DEMO_ENABLED=true.
 * Before connecting real data, add server-side sign-in and check the user's role in this layout and in every data call.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  if (process.env.ADMIN_DEMO_ENABLED !== "true") notFound();
  return (
    <div className="on-dark grid min-h-dvh text-white lg:grid-cols-[17rem_1fr]" style={{ background: "radial-gradient(80% 60% at 90% 0%, #04237d, #001040 50%, #000b33)" }}>
      <a href="#admin-main" className="sr-only z-50 rounded-xl bg-white px-5 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <DashboardSidebar />
      <main id="admin-main" tabIndex={-1} className="min-w-0 p-4 outline-none sm:p-8 lg:p-12">
        <p className="rounded-2xl border border-[#ffd48a] bg-[rgb(255_212_138/.12)] p-4">
          <strong>Demo.</strong> No login and no database. Names marked “Sample” are made up.
        </p>
        <div className="mt-8">{children}</div>
      </main>
      <PointerFX />
    </div>
  );
}
