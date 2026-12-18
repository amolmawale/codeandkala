import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Gauge,
  Layout,
  Smartphone,
  User,
} from "lucide-react";
import { getPortfolioItems } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioCard } from "@/components/PortfolioCard";
import { HowItWorks } from "@/components/HowItWorks";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Website Development",
  description:
    "Custom Business Websites, Portfolio Websites, Landing Pages, and Personal Websites designed and engineered with SEO foundations by Code & कला.",
  path: "/services/website-development",
  keywords: [
    "custom business website India",
    "portfolio website development",
    "landing page design",
    "SEO friendly website development",
    "Code & Kala web development",
  ],
});

const WEB_OFFERINGS = [
  {
    icon: Briefcase,
    title: "Business Websites",
    description:
      "Establish credibility and turn visitors into enquiries with a custom-designed official website tailored to your industry.",
    points: [
      "Custom brand-aligned UI/UX",
      "SEO-friendly structure & metadata",
      "Enquiry forms & WhatsApp integration",
    ],
  },
  {
    icon: Layout,
    title: "Portfolio Websites",
    description:
      "Showcase photography, architecture, design, or creative work in an editorial layout that puts your craft front and centre.",
    points: [
      "Filterable project galleries",
      "Fast-loading visual case studies",
      "Easy admin content updates",
    ],
  },
  {
    icon: Gauge,
    title: "Landing Pages",
    description:
      "High-clarity product launch, campaign, and event landing pages engineered to drive measurable conversions.",
    points: [
      "Focused storytelling & clear CTAs",
      "Lead capture & analytics ready",
      "Rapid turnaround",
    ],
  },
  {
    icon: User,
    title: "Personal Websites",
    description:
      "A refined digital home for consultants, speakers, founders, authors, and independent professionals.",
    points: [
      "Editorial bio & speaking/press kits",
      "Direct booking or contact flow",
      "Custom domain & mobile polish",
    ],
  },
];

export default async function WebsiteDevelopmentPage() {
  const webSamples = await getPortfolioItems({ type: "website" });

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          {
            name: "Website Development",
            path: "/services/website-development",
          },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: "Custom Website Development",
          description:
            "Fast, responsive, SEO-ready business websites, portfolio websites, landing pages, and personal websites built by Code & कला.",
          path: "/services/website-development",
          serviceTypes: WEB_OFFERINGS.map((w) => w.title),
        })}
      />
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
              <Code2 className="w-3.5 h-3.5" />
              Website Development
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium leading-tight">
              Websites That Look Bespoke &amp; Perform Effortlessly.
            </h1>
            <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed max-w-2xl">
              No generic cookie-cutter templates. We design and engineer
              responsive, SEO-ready websites with modern architecture, smooth
              interactions, and intuitive management.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact?service=Website%20Development"
                className="inline-flex items-center gap-2 rounded-full bg-[#242424] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#B9684B] transition-colors"
              >
                Start Your Website Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio?type=website"
                className="inline-flex items-center gap-2 rounded-full border border-[#242424]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#242424] hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
              >
                View Sample Work
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#242424]/10 p-4 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/artwork/service-web.svg"
                alt="Code & कला Website Development Mockup"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
              What We Build
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
              Tailored Website Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {WEB_OFFERINGS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-[#F7F3ED] border border-[#242424]/8 p-8 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#B9684B]/25 text-[#B9684B] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#242424] font-medium">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A4642] leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 text-sm text-[#242424]"
                      >
                        <Check className="w-4 h-4 text-[#B9684B] shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl bg-[#242424] text-[#F7F3ED] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#B9684B]/25 text-[#B9684B] flex items-center justify-center shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif text-2xl text-white">
                  Every Website Includes Mobile-First Polish &amp; SEO Basics
                </div>
                <p className="text-xs sm:text-sm text-[#F7F3ED]/70 mt-1">
                  Clean performance, accessible navigation, SSL-ready
                  deployment, and full handover support.
                </p>
              </div>
            </div>
            <Link
              href="/contact?service=Website%20Development"
              className="rounded-full bg-[#B9684B] text-white px-6 py-3 text-sm font-semibold hover:bg-[#9B5238] transition-colors shrink-0"
            >
              Get a Proposal
            </Link>
          </div>
        </div>
      </section>

      {/* Website Samples */}
      {webSamples.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
                Sample Concepts
              </p>
              <h2 className="font-serif text-4xl text-[#242424] font-medium">
                Website Design Showcase
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {webSamples.map((item) => (
                <PortfolioCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <HowItWorks />
    </div>
  );
}
