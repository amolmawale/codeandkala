import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getPortfolioItems } from "@/lib/db";
import type { PortfolioType } from "@/lib/types";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Invitation Gallery",
  description:
    "Browse Code & कला (Code & Kala) sample digital invitation websites, custom website concepts, and brand identity showcases.",
  path: "/portfolio",
  keywords: [
    "digital invitation samples",
    "wedding website portfolio",
    "website design showcase India",
    "Code & Kala portfolio",
  ],
});

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const items = await getPortfolioItems();

  const validType: "all" | PortfolioType =
    type === "invitation" || type === "website" || type === "branding"
      ? type
      : "all";

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio & Gallery", path: "/portfolio" },
        ])}
      />
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-16 lg:py-22">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Invitation Gallery &amp; Portfolio
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium">
            Crafted Digital Experiences
          </h1>
          <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
            Explore our sample digital invitation websites, responsive web
            design concepts, and branding suites. All demonstration projects are
            clearly labelled as sample designs and can be customised to match
            your story.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioExplorer items={items} initialType={validType} />

          <div className="mt-16 rounded-3xl bg-[#242424] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                Want a Bespoke Design Created Just for You?
              </h2>
              <p className="text-sm text-[#F7F3ED]/75 mt-2">
                Share your theme, colours, or inspiration image and we&apos;ll
                craft something one-of-a-kind.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#9B5238] transition-colors shrink-0"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
