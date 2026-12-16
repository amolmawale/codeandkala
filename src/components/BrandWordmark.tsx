import { twMerge } from "tailwind-merge";

/**
 * Professional bilingual wordmark for "Code & कला".
 * Latin uses the display serif; Devanagari uses a matched Devanagari serif
 * with optical size/weight balancing so the mark reads as one brand.
 */
export function BrandWordmark({
  name,
  className,
  latinClassName,
  devaClassName,
  as: Tag = "span",
}: {
  name: string;
  className?: string;
  latinClassName?: string;
  devaClassName?: string;
  as?: "span" | "div" | "p" | "h1" | "h2";
}) {
  const trimmed = name.trim();
  const marker = "कला";
  const index = trimmed.indexOf(marker);

  if (index === -1) {
    return (
      <Tag className={twMerge("ck-brand font-serif", className)}>
        {trimmed}
      </Tag>
    );
  }

  const latin = trimmed.slice(0, index).trimEnd();
  const rest = trimmed.slice(index + marker.length);

  return (
    <Tag
      className={twMerge(
        "ck-brand inline-flex items-baseline gap-[0.18em] font-serif",
        className
      )}
    >
      <span className={twMerge("ck-brand-latin", latinClassName)}>{latin}</span>
      <span
        className={twMerge(
          "ck-brand-deva font-deva font-medium tracking-normal",
          devaClassName
        )}
        lang="hi"
      >
        {marker}
      </span>
      {rest ? <span className={latinClassName}>{rest}</span> : null}
    </Tag>
  );
}
