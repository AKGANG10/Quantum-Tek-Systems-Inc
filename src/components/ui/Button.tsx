import Link from "next/link";
import { Tail } from "./Tail";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "ghost" | "outline";
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
};

/** A link that looks like a button. Use a real <button> for actions that stay on the page. */
export function ButtonLink({ href, children, variant = "primary", arrow = false, magnetic = false, className = "" }: Props) {
  const props = {
    className: `btn btn-${variant} ${className}`,
    ...(magnetic ? { "data-magnetic": "" } : {}),
  };
  const inner = (
    <>
      {children}
      {arrow && <Tail />}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} {...props}>
      {inner}
    </Link>
  ) : (
    <a href={href} {...props}>
      {inner}
    </a>
  );
}
