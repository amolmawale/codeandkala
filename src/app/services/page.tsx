import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { getServices } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { HowItWorks } from "@/components/HowItWorks";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Code & कला (Code & Kala) services: custom Website Development, bespoke Digital Invitation Websites, and Graphic Design & Branding.",
  path: "/services",
  keywords: [
    "website development services",
    "digital invitation website service",
    "graphic design and branding India",
    "Code & Kala services",
  ],
});

export default async function ServicesPage() {
  const services = await getServices(false);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: "Code & कला Creative Digital Services",
          description:
            "Custom website development, interactive digital invitation websites, and brand identity design.",
          path: "/services",
          serviceTypes: services.map((s) => s.title),
        })}
      />
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Creative Digital Services
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium">
            Crafted for Brands, Founders &amp; Celebrations
          </h1>
          <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
            Every project combines refined visual design, smooth interactivity,
            and mobile-first engineering.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[32px] bg-white border border-[#242424]/10 p-6 sm:p-10 shadow-xs"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-[#F7F3ED] border border-[#242424]/8">
                  {service.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={service.image_url}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs uppercase tracking-[0.22em] text-[#B9684B] font-semibold">
                  0{idx + 1} · Service
                </span>
                <h2 className="font-serif text-4xl text-[#242424] font-medium">
                  {service.title}
                </h2>
                <p className="text-sm font-medium text-[#B9684B]">
                  {service.tagline}
                </p>
                <p className="text-[#4A4642] leading-relaxed">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-[#242424]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#F3E5DE] text-[#B9684B] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      {feat}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#242424] text-white px-6 py-3 text-sm font-semibold hover:bg-[#B9684B] transition-colors"
                  >
                    Explore {service.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#242424]/20 px-6 py-3 text-sm font-semibold text-[#242424] hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}
