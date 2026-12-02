type Props = { title: string; text: string; children?: React.ReactNode; headingLevel?: 2 | 3 };

/** Says plainly that there is nothing here yet, and offers a next step. */
export function EmptyState({ title, text, children, headingLevel = 2 }: Props) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className="rounded-[28px] border-2 border-dashed border-[#b4c2de] bg-white px-6 py-12 sm:px-12 sm:py-16">
      <Heading className="h3 text-navy">{title}</Heading>
      <p className="measure mt-3 text-slate">{text}</p>
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}
