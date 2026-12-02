import { QuantumStage } from "../3d/QuantumStage";
import { PageCurtain } from "../motion/PageCurtain";
import { PointerFX } from "../motion/PointerFX";
import { ScrollFX } from "../motion/ScrollFX";
import { Navbar } from "../navigation/Navbar";
import { Footer } from "./Footer";

/** Header, 3D stage, and footer shared by every public page. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-xl bg-white px-5 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <div id="top-marker" className="absolute top-0 h-px w-px" aria-hidden="true" />
      <QuantumStage />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <PageCurtain />
      <ScrollFX />
      <PointerFX />
    </>
  );
}
