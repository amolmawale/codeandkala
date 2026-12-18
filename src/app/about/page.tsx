import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Compass, HeartHandshake, Palette, Sparkles } from "lucide-react";
import { getSiteSettings } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Discover the story and creative philosophy behind Code & कला (Code & Kala) — uniting clean web technology and Indian artistic craft.",
  path: "/about",
  keywords: [
    "about Code & Kala",
    "Code & कला agency",
    "creative digital agency India",
    "digital invitation studio Mumbai",
  ],
});

const VALUES = [
  {
    icon: Palette,
    title: "Artistry Without Clutter",
    text: "We pair warm Indian artistic sensibility with clean, modern editorial design so every page breathes with intention.",
  },
  {
    icon: Code2,
    title: "Thoughtful Engineering",
    text: "Fast loading speeds, crisp typography across every screen size, SEO foundations, and dependable full-stack craftsmanship.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Collaboration",
    text: "Whether it's a family wedding invitation or a founder's brand website, we listen closely and refine every detail with you.",
  },
  {
    icon: Compass,
    title: "Built to Share & Scale",
    text: "From one-tap WhatsApp invitation sharing to easy-to-manage business websites, everything we build is effortless to use.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      {/* Header */}
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            About Code &amp; कला
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium leading-tight">
            {settings.about_headline}
          </h1>
          <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
            {settings.about_body}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold">
              Why &ldquo;Code &amp; कला&rdquo;?
            </p>
            <h2 className="font-serif text-4xl text-[#242424] font-medium">
              Two worlds that belong together.
            </h2>
            <p className="text-[#4A4642] leading-relaxed">
              In Hindi and Sanskrit, <strong>कला (Kala)</strong> means art, craft,
              and creative expression. <strong>Code</strong> represents structure,
              interactivity, and modern web engineering. Too often, websites
              feel sterile and technical, while creative invitations remain
              static images that lose their magic on phones.
            </p>
            <p className="text-[#4A4642] leading-relaxed">
              We founded Code &amp; कला to bridge that gap—bringing together
              illustrative storytelling, warm typography, and responsive web
              development so individuals, celebrations, and businesses get
              digital experiences that feel genuinely unforgettable.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="rounded-3xl bg-[#F7F3ED] border border-[#242424]/8 p-6 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white border border-[#B9684B]/25 text-[#B9684B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#242424] font-medium">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#4A4642] leading-relaxed">
                      {val.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#242424] text-white p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Ready to build something memorable?
            </h2>
            <p className="text-sm text-[#F7F3ED]/75">
              Explore our digital invitations or share your website &amp; brand
              brief with our studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-6 py-3 text-sm font-semibold hover:bg-[#9B5238] transition-colors"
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
