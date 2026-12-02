import { LegalPage } from "@/components/sections/LegalPage";
import { clips, photos } from "@/data/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Image credits", "Sources and licenses for the photos and clips on this website.", "/credits");

const list = (items: (typeof photos)[keyof typeof photos][] | (typeof clips)[keyof typeof clips][]) => (
  <ul className="mt-4 divide-y divide-line border-y border-line">
    {items.map((i) => (
      <li key={i.src} className="py-4">
        <a href={i.credit.source} className="font-bold text-blue underline">
          {i.credit.title}
        </a>
        <p className="text-slate">
          {i.credit.author}. {i.credit.license}.{"note" in i.credit ? ` ${i.credit.note}.` : ""}
        </p>
      </li>
    ))}
  </ul>
);

export default function CreditsPage() {
  return (
    <LegalPage
      title="Image credits"
      lead="Where our photos and clips come from."
      sections={[
        { title: "Photos", children: list(Object.values(photos)) },
        { title: "Clips", children: list(Object.values(clips)) },
        { title: "Please note", text: "These photos and clips set the scene. They do not show our staff, offices, or clients. NASA and the other sources do not endorse us." },
        { title: "Artwork", text: "The drawings and 3D scenes were made for this website." },
      ]}
    />
  );
}
