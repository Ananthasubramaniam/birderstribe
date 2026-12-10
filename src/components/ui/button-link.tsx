import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: Props) {
  const base =
    "group inline-flex items-center gap-3 px-6 py-3.5 text-[13px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-paper";
  const styles = {
    primary:
      "bg-forest text-[#f6f4ee] hover:bg-forest-deep",
    secondary:
      "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    light:
      "border border-white/60 text-white hover:bg-white hover:text-forest-deep",
    ghost:
      "px-0 py-2 text-forest hover:text-forest-deep",
  }[variant];

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}
