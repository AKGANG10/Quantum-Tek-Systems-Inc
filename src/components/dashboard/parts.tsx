/** Status always has an icon and a word, never color alone. */
const looks = {
  ok: { mark: "✓", color: "#8ff0b8" },
  todo: { mark: "!", color: "#ffd48a" },
  new: { mark: "●", color: "#5ce1ff" },
  open: { mark: "◐", color: "#ffd48a" },
  done: { mark: "✓", color: "#8ff0b8" },
} as const;

export type Look = keyof typeof looks;

export function Status({ look, children }: { look: Look; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold whitespace-nowrap">
      <span aria-hidden="true" style={{ color: looks[look].color }}>
        {looks[look].mark}
      </span>
      {children}
    </span>
  );
}

export function Panel({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="glass p-6 sm:p-8" data-glow>
      <h2 className="h3 font-bold">{title}</h2>
      {note && <p className="mt-1 text-fog">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-b border-[rgb(157_184_255/.35)] py-3 pr-6 font-semibold text-fog">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-[rgb(157_184_255/.16)] py-3.5 pr-6 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DarkEmpty({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-[rgb(157_184_255/.4)] p-8">
      <p className="h3 font-bold">{title}</p>
      <p className="measure mt-2 text-fog">{text}</p>
    </div>
  );
}
