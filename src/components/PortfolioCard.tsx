import Link from "next/link";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  const enquiryHref = `/contact?service=${encodeURIComponent(
    item.type === "invitation"
      ? "Digital Invitation Website"
      : item.type === "website"
        ? "Website Development"
        : "Graphic Design & Branding"
  )}&category=${encodeURIComponent(item.category_label)}&design=${encodeURIComponent(
    item.title
  )}`;

  const isExternalDemo = item.demo_url?.startsWith("http");

  return (
    <article className="group flex flex-col rounded-3xl bg-white border border-[#242424]/10 overflow-hidden hover:border-[#B9684B]/45 hover:shadow-xl hover:shadow-[#242424]/6 transition-all duration-300">
      {/* Preview Image */}
      <div className="relative aspect-[16/11] bg-[#F7F3ED] overflow-hidden">
        {item.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image_url}
            alt={`${item.title} — ${item.category_label}`}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#B9684B] font-serif text-2xl">
            {item.title}
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#242424]/10 text-[11px] font-medium text-[#242424]">
            {item.subcategory}
          </span>
          {item.is_sample && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#242424]/88 text-[#F7F3ED] text-[10px] uppercase tracking-wider font-medium">
              <Sparkles className="w-3 h-3 text-[#B9684B]" />
              Sample Design
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#B9684B] font-semibold">
            {item.category_label}
          </span>
          {item.palette.length > 0 && (
            <div className="flex items-center gap-1" aria-label="Colour palette">
              {item.palette.slice(0, 4).map((hex, i) => (
                <span
                  key={`${hex}-${i}`}
                  className="w-3.5 h-3.5 rounded-full border border-[#242424]/15"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>
          )}
        </div>

        <h3 className="font-serif text-2xl text-[#242424] font-medium group-hover:text-[#B9684B] transition-colors">
          {item.title}
        </h3>

        <p className="text-sm text-[#4A4642] leading-relaxed mt-2 flex-1">
          {item.short_description}
        </p>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#F7F3ED] text-[#4A4642]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-[#242424]/8 flex flex-wrap items-center gap-2.5">
          {item.demo_url &&
            (isExternalDemo ? (
              <a
                href={item.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#242424] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[#B9684B] transition-colors"
              >
                Live Demo
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="sr-only"> of {item.title}</span>
              </a>
            ) : (
              <Link
                href={item.demo_url}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#242424] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[#B9684B] transition-colors"
              >
                Live Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span className="sr-only"> of {item.title}</span>
              </Link>
            ))}

          <Link
            href={enquiryHref}
            className={`${
              item.demo_url ? "flex-1" : "w-full"
            } inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B9684B] text-[#B9684B] px-4 py-2.5 text-xs font-semibold hover:bg-[#B9684B] hover:text-white transition-colors`}
          >
            Enquire Now
            <span className="sr-only"> about {item.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
