import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Heart,
  Palette,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import {
  getInvitationCategories,
  getPortfolioItems,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/db";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { BrandWordmark } from "@/components/BrandWordmark";
import { HeroMockup } from "@/components/HeroMockup";
import { HowItWorks } from "@/components/HowItWorks";
import { PortfolioCard } from "@/components/PortfolioCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  absoluteTitle:
    "Code & कला (Code & Kala) — Digital Invitations & Website Development",
  description:
    "Code & कला (Code & Kala) designs bespoke digital wedding & celebration invitation websites, custom business websites, and brand identities across India & worldwide.",
  path: "/",
  keywords: [
    "Code & Kala",
    "Code & कला",
    "digital wedding invitation website",
    "online invitation website India",
    "custom website development",
    "brand identity design",
  ],
});

function ServiceIcon({ name }: { name: string }) {
  if (name === "Code2") return <Code2 className="w-5 h-5" />;
  if (name === "Palette") return <Palette className="w-5 h-5" />;
  return <Sparkles className="w-5 h-5" />;
}

export default async function HomePage() {
  const [settings, services, categories, allFeatured, testimonials] =
    await Promise.all([
      getSiteSettings(),
      getServices(false),
      getInvitationCategories(),
      getPortfolioItems({ featured: true }),
      getTestimonials(true),
    ]);
  const featuredPortfolio = allFeatured.slice(0, 6);

  return (
    <div>
      <JsonLd
        data={buildServiceJsonLd({
          name: "Digital Invitation Websites & Custom Web Development",
          description:
            "Bespoke digital wedding, birthday, engagement, and anniversary invitation websites, custom business websites, and brand identity design by Code & कला.",
          path: "/",
          serviceTypes: [
            ...services.map((s) => s.title),
            ...categories.map((c) => c.name),
          ],
        })}
      />
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F3ED] bg-kala-pattern pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs font-medium text-[#B9684B] shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{settings.hero_badge}</span>
              </div>

              <div>
                <BrandWordmark
                  name={settings.brand_name}
                  className="text-xl sm:text-2xl text-[#242424]"
                />
                <p className="font-serif italic text-base sm:text-lg text-[#B9684B] mt-0.5">
                  {settings.tagline}
                </p>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] leading-[1.08] text-[#242424] font-medium tracking-tight">
                {settings.hero_headline}
              </h1>

              <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed max-w-xl">
                {settings.hero_subheadline}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#242424] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#B9684B] transition-colors shadow-sm"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#242424]/25 bg-white text-[#242424] px-7 py-3.5 text-sm font-semibold hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
                >
                  Start Your Project
                </Link>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 max-w-md border-t border-[#242424]/10">
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#242424]">
                    5+
                  </div>
                  <div className="text-xs text-[#4A4642]">
                    Invitation Categories
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#242424]">
                    100%
                  </div>
                  <div className="text-xs text-[#4A4642]">
                    Customisable Craft
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl text-[#242424]">
                    Mobile
                  </div>
                  <div className="text-xs text-[#4A4642]">
                    First &amp; Fast
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pb-8">
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US INTRO */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#242424]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#F7F3ED] border border-[#B9684B]/25 p-8 sm:p-10 relative overflow-hidden">
                <div className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-4">
                  Our Philosophy
                </div>
                <div className="space-y-5">
                  <div className="rounded-2xl bg-white p-5 border border-[#242424]/8">
                    <div className="font-serif text-2xl text-[#242424]">
                      Code <span className="text-[#B9684B]">· Technology</span>
                    </div>
                    <p className="text-sm text-[#4A4642] mt-1.5 leading-relaxed">
                      Clean architecture, fast loading, mobile responsiveness,
                      and interactive experiences that simply work.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-5 border border-[#242424]/8">
                    <div className="font-serif text-2xl text-[#242424]">
                      <span className="font-deva font-medium">कला</span>{" "}
                      <span className="text-[#B9684B]">· Artistry</span>
                    </div>
                    <p className="text-sm text-[#4A4642] mt-1.5 leading-relaxed">
                      Warmth, cultural storytelling, refined typography, and
                      bespoke illustrations inspired by Indian heritage and
                      modern minimalism.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold">
                About Code &amp; कला
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium leading-tight">
                {settings.about_headline}
              </h2>
              <p className="text-[#4A4642] text-base sm:text-lg leading-relaxed">
                {settings.about_body}
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9684B] hover:text-[#242424] transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-3">
                What We Craft
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
                Our Services
              </h2>
              <p className="text-[#4A4642] mt-3 leading-relaxed">
                Tailored digital craftsmanship for businesses, creators, and
                life&apos;s most joyful celebrations.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] hover:text-[#B9684B] transition-colors"
            >
              View All Services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col rounded-3xl bg-white border border-[#242424]/10 overflow-hidden hover:border-[#B9684B]/45 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[16/10] bg-[#F7F3ED] overflow-hidden relative">
                  {service.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={service.image_url}
                      alt={service.title}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/95 border border-[#242424]/10 text-[#B9684B] flex items-center justify-center shadow-xs">
                    <ServiceIcon name={service.icon_name} />
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-3xl text-[#242424] font-medium">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4A4642] mt-2.5 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 flex-1">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-[#242424]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#F3E5DE] text-[#B9684B] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 pt-5 border-t border-[#242424]/8">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] group-hover:text-[#B9684B] transition-colors"
                    >
                      Explore More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE DIGITAL INVITATIONS SPOTLIGHT */}
      <section className="py-20 lg:py-24 bg-[#242424] text-[#F7F3ED] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="ck-on-dark inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-[#B9684B] mb-4">
                <Heart className="w-3.5 h-3.5" />
                Signature Offering
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-white font-medium">
                Bespoke Digital Invitation Websites
              </h2>
              <p className="text-[#F7F3ED]/75 mt-4 leading-relaxed">
                Replace static PDFs with an unforgettable interactive
                celebration website—featuring live countdowns, event schedules,
                venue maps, photo galleries, and effortless WhatsApp sharing.
              </p>
            </div>
            <Link
              href="/digital-invitations"
              className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-6 py-3 text-sm font-semibold hover:bg-[#9B5238] transition-colors shrink-0 self-start lg:self-auto"
            >
              Explore All Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white/6 border border-white/12 overflow-hidden hover:border-[#B9684B]/70 transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#F7F3ED] overflow-hidden">
                  {cat.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#F7F3ED]/70 mt-2 leading-relaxed">
                    {cat.short_description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4 flex-1 content-start">
                    {cat.subcategories.slice(0, 4).map((sub) => (
                      <span
                        key={sub}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-[#F7F3ED]/85"
                      >
                        {sub}
                      </span>
                    ))}
                    {cat.subcategories.length > 4 && (
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#B9684B]/25 text-[#F3E5DE]">
                        +{cat.subcategories.length - 4} more
                      </span>
                    )}
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                    <Link
                      href={`/digital-invitations/${cat.slug}`}
                      className="flex-1 text-center rounded-full bg-white text-[#242424] py-2.5 text-xs font-semibold hover:bg-[#B9684B] hover:text-white transition-colors"
                    >
                      View Designs
                      <span className="sr-only"> for {cat.name}</span>
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        "Digital Invitation Website"
                      )}&category=${encodeURIComponent(cat.name)}`}
                      className="flex-1 text-center rounded-full border border-white/25 text-white py-2.5 text-xs font-semibold hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
                    >
                      Request Design
                      <span className="sr-only"> for {cat.name}</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED SAMPLE SHOWCASE */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-3">
                Curated Demonstration Gallery
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
                Sample Designs &amp; Live Demos
              </h2>
              <p className="text-[#4A4642] mt-3 leading-relaxed">
                Open the live invitation websites that are already deployed.
                Each demonstration design is labelled as a sample and can be
                fully personalised for you.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] hover:text-[#B9684B] transition-colors"
            >
              Explore Full Portfolio
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredPortfolio.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <HowItWorks />

      {/* 7. VERIFIED CLIENT TESTIMONIALS (Rendered only when genuine reviews are published in Admin) */}
      {testimonials.length > 0 && (
        <section className="py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-3">
                Verified Client Words
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
                Trusted by Families &amp; Founders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-3xl bg-white border border-[#242424]/10 p-7 flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-[#B9684B]/45 mb-4" />
                    <p className="text-sm text-[#242424] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#242424]/8 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-sm text-[#242424]">
                        {t.client_name}
                      </div>
                      <div className="text-xs text-[#4A4642]">
                        {t.client_role} · {t.project_type}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#B9684B]">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#B9684B]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. FINAL CTA BANNER */}
      <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#242424] via-[#2E2926] to-[#3B261E] text-white p-7 sm:p-14 lg:p-16 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-5 sm:space-y-6 relative z-10">
            <p className="text-xs uppercase tracking-[0.26em] text-[#E6A991] font-semibold">
              Let&apos;s Create Together
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-tight">
              Have a Celebration or Brand Idea in Mind?
            </h2>
            <p className="text-[#F7F3ED]/80 text-base sm:text-lg leading-relaxed">
              Share your vision with Code &amp; कला. We&apos;ll help you choose
              the right digital invitation style, website architecture, or brand
              direction.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-8 py-4 text-sm font-semibold hover:bg-[#9B5238] transition-colors"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/digital-invitations"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 text-white px-8 py-4 text-sm font-semibold hover:bg-white hover:text-[#242424] transition-colors"
              >
                Browse Digital Invitations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
