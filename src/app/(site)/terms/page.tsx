import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms", "The terms for using the Quantum Tek Systems Inc website.", "/terms");

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      lead="The rules for using this website."
      draft="A lawyer should review and complete this page before launch."
      sections={[
        { title: "About this website", text: `This website is run by ${site.name}. It gives general information about our services.` },
        { title: "No contract", text: "Reading this website or sending a message does not create a contract. Any project needs its own written agreement." },
        { title: "Our content", text: "The logo, text, and drawings on this website belong to us. Photos and clips are public domain or CC0, and are listed on our image credits page. [To be confirmed by legal review.]" },
        { title: "Links to other websites", text: "We link to some outside websites, such as Google Maps. We do not control what they publish." },
        { title: "Limits of responsibility", text: "[To be completed by legal review.]" },
        { title: "Governing law", text: "[To be completed by legal review.]" },
        { title: "Contact", text: `Questions about these terms: ${site.email}.` },
      ]}
    />
  );
}
