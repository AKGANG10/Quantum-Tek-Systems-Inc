import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy", "What information this website collects and how it is used.", "/privacy");

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      lead="What this website collects, and why."
      draft="A lawyer should review this page before launch. It describes how the website works today."
      sections={[
        {
          title: "What you send us",
          text: "When you use the contact form, we receive the details you enter:",
          list: ["Your name and email address", "Your company and phone number, if you add them", "The topic, project details, and message"],
        },
        { title: "How we use it", text: "We use these details to read your message and reply to you." },
        { title: "Who handles it", text: "The form sends your message through EmailJS, an email delivery service, to our inbox. EmailJS has its own privacy policy." },
        { title: "Cookies and tracking", text: "This website does not set cookies and does not use advertising or analytics trackers. Our hosting provider may keep standard server logs." },
        { title: "How long we keep it", text: "[To be completed by the company: how long messages are kept.]" },
        { title: "Your choices and rights", text: `To ask what we hold about you, or to have it corrected or deleted, email ${site.email}. [To be completed by legal review: rights that apply by state or country.]` },
        { title: "Contact", text: `${site.name}, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}. Email: ${site.email}.` },
      ]}
    />
  );
}
