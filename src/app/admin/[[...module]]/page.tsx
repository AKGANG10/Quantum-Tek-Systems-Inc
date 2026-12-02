import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modules, type ModuleSlug } from "@/components/dashboard/modules";
import { DarkEmpty, DataTable, Panel, Status, type Look } from "@/components/dashboard/parts";
import { Art, artwork } from "@/components/ui/Art";
import { articles, jobs } from "@/data/content";
import { demoApplications, demoInquiries } from "@/data/demo/admin";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { site, siteUrl } from "@/data/site";
import { techGroups, technologies } from "@/data/technologies";
import { missingEmailSettings } from "@/lib/email/emailjs";

type Params = { params: Promise<{ module?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => modules.map((m) => ({ module: m.slug ? [m.slug] : [] }));

const statusWord: Record<string, string> = { new: "New", open: "In progress", done: "Done" };
const confirmCell = (confirmed: boolean) => (confirmed ? <Status look="ok">Confirmed</Status> : <Status look="todo">Needs confirmation</Status>);
const sampleRows = (rows: readonly { id: string; name: string; subject: string; received: string; status: string }[]) =>
  rows.map((r) => [r.id, r.name, r.subject, r.received, <Status key="s" look={r.status as Look}>{statusWord[r.status]}</Status>]);

const toConfirm = (list: { confirmed: boolean }[]) => list.filter((x) => !x.confirmed).length;

function Overview() {
  const missing = missingEmailSettings();
  const checks: { label: string; ok: boolean; text: string; href: string }[] = [
    { label: "Contact form email", ok: missing.length === 0, text: missing.length ? `Missing: ${missing.join(", ")}` : "All settings are filled in", href: "/admin/settings" },
    { label: "Services", ok: toConfirm(services) === 0, text: `${toConfirm(services)} of ${services.length} need confirmation`, href: "/admin/services" },
    { label: "Industries", ok: toConfirm(industries) === 0, text: `${toConfirm(industries)} of ${industries.length} need confirmation`, href: "/admin/industries" },
    { label: "Articles", ok: articles.length > 0, text: articles.length ? `${articles.length} listed` : "None published", href: "/admin/insights" },
    { label: "Open roles", ok: jobs.length > 0, text: jobs.length ? `${jobs.length} listed` : "None listed", href: "/careers" },
    { label: "Privacy and terms", ok: false, text: "Drafts need legal review", href: "/privacy" },
  ];
  return (
    <div className="grid grid-cols-1 gap-5">
      <Panel title="Before launch" note="This list reads the real website files.">
        <DataTable caption="Launch checklist" head={["Item", "Status", "Details"]} rows={checks.map((c) => [<Link key="l" href={c.href} className="font-bold underline">{c.label}</Link>, <Status key="s" look={c.ok ? "ok" : "todo"}>{c.ok ? "Ready" : "To do"}</Status>, c.text])} />
      </Panel>
      <Panel title="Latest inquiries" note="Sample data.">
        <DataTable caption="Sample inquiries" head={["ID", "Name", "Topic", "Received", "Status"]} rows={sampleRows(demoInquiries)} />
      </Panel>
    </div>
  );
}

function view(slug: ModuleSlug) {
  switch (slug) {
    case "":
      return <Overview />;
    case "inquiries":
      return (
        <Panel title="Inquiries" note="Sample data. Real messages go to email and are not stored by the website.">
          <DataTable caption="Sample inquiries" head={["ID", "Name", "Topic", "Received", "Status"]} rows={sampleRows(demoInquiries)} />
        </Panel>
      );
    case "applications":
      return (
        <Panel title="Applications" note="Sample data. Real applications go to email.">
          <DataTable caption="Sample applications" head={["ID", "Name", "Role", "Received", "Status"]} rows={sampleRows(demoApplications)} />
        </Panel>
      );
    case "insights":
      return (
        <Panel title="Articles" note="Edit in src/data/content.ts.">
          {articles.length ? (
            <DataTable caption="Articles" head={["Title", "Category", "Date"]} rows={articles.map((a) => [a.title, a.category, a.date])} />
          ) : (
            <DarkEmpty title="No articles yet" text="Add the first article in src/data/content.ts. It will appear on the Insights page." />
          )}
        </Panel>
      );
    case "services":
      return (
        <Panel title="Services" note="Edit in src/data/services.ts. Confirm that the company offers each one.">
          <DataTable caption="Services" head={["Service", "Status", "Page"]} rows={services.map((s) => [s.name, confirmCell(s.confirmed), <Link key="l" href={`/services/${s.slug}`} className="underline" aria-label={`View ${s.name}`}>View page</Link>])} />
        </Panel>
      );
    case "industries":
      return (
        <Panel title="Industries" note="Edit in src/data/industries.ts.">
          <DataTable caption="Industries" head={["Industry", "Status"]} rows={industries.map((i) => [i.name, confirmCell(i.confirmed)])} />
        </Panel>
      );
    case "technology":
      return (
        <Panel title="Technology" note="Edit in src/data/technologies.ts. These are capability areas, not product claims.">
          <DataTable caption="Technology areas" head={["Area", "Parts"]} rows={techGroups.map((g) => [g.name, technologies.filter((t) => t.group === g.id).map((t) => t.name).join(", ")])} />
        </Panel>
      );
    case "media":
      return (
        <Panel title="Media" note="The logo is in public/brand. The artwork is drawn in src/components/art.">
          <ul className="grid gap-4 sm:grid-cols-2">
            <li className="grid place-items-center rounded-2xl bg-white p-6">
              <Image src="/brand/logo-full.png" alt="Company logo" width={1186} height={996} sizes="180px" className="h-auto w-44" />
            </li>
            {(Object.keys(artwork) as (keyof typeof artwork)[]).map((name) => (
              <li key={name}>
                <Art name={name} className="aspect-[16/11]" />
              </li>
            ))}
          </ul>
        </Panel>
      );
    case "settings": {
      const missing = missingEmailSettings();
      const env = ["EMAILJS_SERVICE_ID", "EMAILJS_TEMPLATE_ID", "EMAILJS_PUBLIC_KEY", "EMAILJS_PRIVATE_KEY"];
      return (
        <div className="grid grid-cols-1 gap-5">
          <Panel title="Company details" note="Edit in src/data/site.ts.">
            <DataTable caption="Company details" head={["Setting", "Value"]} rows={[["Name", site.name], ["Website", siteUrl], ["Contact", site.contactName], ["Email", site.email], ["Phone", site.phone.display], ["Address", `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`]]} />
          </Panel>
          <Panel title="Email settings" note="Set in .env.local or with your hosting provider. Values are never shown here.">
            <DataTable caption="Email settings" head={["Setting", "Status"]} rows={env.map((e) => [e, missing.includes(e) ? <Status key="s" look="todo">Missing</Status> : <Status key="s" look="ok">Filled in</Status>])} />
          </Panel>
        </div>
      );
    }
  }
}

export default async function AdminPage({ params }: Params) {
  const slug = (await params).module?.join("/") ?? "";
  const current = modules.find((m) => m.slug === slug);
  if (!current) notFound();
  return (
    <>
      <h1 className="h1 mb-8">{current.name}</h1>
      {view(current.slug)}
    </>
  );
}
