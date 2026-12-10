export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`mb-6 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase ${
          light ? "text-[#d2daca]" : "text-olive"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        <span className={`inline-block h-px w-7 ${light ? "bg-[#d2daca]/60" : "bg-olive/50"}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-[2.5rem] leading-[1.06] tracking-[-0.02em] text-balance sm:text-5xl sm:leading-[1.04] ${
          light ? "text-[#f5f3ed]" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 max-w-xl text-[17px] leading-[1.85] ${
            light ? "text-[#dde3d6]" : "text-ink-muted"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
