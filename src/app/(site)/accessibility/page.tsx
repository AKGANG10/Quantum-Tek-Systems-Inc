import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Accessibility", "How this website supports people with disabilities, and how to report a problem.", "/accessibility");

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      lead="We want everyone to be able to use this website."
      sections={[
        { title: "Our goal", text: "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. No outside group has audited this website yet." },
        {
          title: "What we have done",
          list: [
            "You can use every page and menu with a keyboard.",
            "The 3D artwork is hidden from screen readers, because the text says the same thing.",
            "If your device asks for less motion, moving effects are turned off.",
            "The \"Pause motion\" button at the bottom of every page stops moving effects.",
            "Form errors are written in words and linked to the right field.",
            "The website still works if 3D graphics are not available.",
          ],
        },
        { title: "Tell us about a problem", text: `Email ${site.email} or call ${site.phone.display}. Tell us which page you were on and what went wrong. We will look into it.` },
      ]}
    />
  );
}
