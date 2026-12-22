import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  Clock,
  MapPin,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import { getInvitationCategories, getPortfolioItems } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { HowItWorks } from "@/components/HowItWorks";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Invitations",
  description:
    "Bespoke interactive digital invitation websites for Weddings, Birthdays, Engagements, Anniversaries, and Special Occasions with live countdowns, RSVP, and maps.",
  path: "/digital-invitations",
  keywords: [
    "digital wedding invitation website",
    "online invitation website India",
    "WhatsApp wedding invite link",
    "birthday digital invitation website",
    "engagement invitation website",
    "anniversary invitation website",
  ],
});

const INVITATION_FAQS = [
  {
    question: "How does a digital invitation website work compared to a PDF?",
    answer:
      "Instead of sending a static PDF or heavy video file, you share one personalised link on WhatsApp or social media. Guests see your story, live countdown, multi-event schedule, Google Maps venue directions, and an interactive RSVP form formatted cleanly for every mobile screen.",
  },
  {
    question:
      "Can we customise colours, regional languages, and event schedules?",
    answer:
      "Yes. Every design can be tailored with your names, family blessings, regional wording or Devanagari accents, custom colour palette, ceremony timings, dress codes, and photo gallery.",
  },
  {
    question: "How long does it take to launch our invitation website?",
    answer:
      "Most personalised digital invitation websites are designed, customised, and ready to share within a few days after you share your event details and photos.",
  },
  {
    question: "Do guests need to install an app to open the invitation?",
    answer:
      "No app is needed. Your digital invitation opens directly in any mobile or desktop browser with a rich preview card when shared on WhatsApp.",
  },
];

const INVITE_FEATURES = [
  {
    icon: Clock,
    title: "Live Countdown & Schedules",
    text: "Keep guests excited with live countdowns and clear multi-event itineraries.",
  },
  {
    icon: MapPin,
    title: "One-Tap Venue Directions",
    text: "Embedded Google Maps links and travel notes so nobody gets lost.",
  },
  {
    icon: Users,
    title: "Effortless Guest RSVP",
    text: "Collect attendance, guest counts, and blessings seamlessly online.",
  },
  {
    icon: Share2,
    title: "Instant WhatsApp Sharing",
    text: "One elegant link with rich preview cards—zero bulky PDF downloads.",
  },
];

export default async function DigitalInvitationsPage() {
  const [categories, invitationSamples] = await Promise.all([
    getInvitationCategories(),
    getPortfolioItems({ type: "invitation" }),
  ]);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Digital Invitations", path: "/digital-invitations" },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: "Bespoke Digital Invitation Websites",
          description:
            "Interactive, WhatsApp-shareable digital invitation websites for weddings, birthdays, engagements, anniversaries, and special occasions.",
          path: "/digital-invitations",
          serviceTypes: categories.map((c) => c.name),
        })}
      />
      <JsonLd data={buildFaqJsonLd(INVITATION_FAQS)} />
      {/* Flagship Hero */}
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#B9684B] font-semibold">
              <CalendarHeart className="w-3.5 h-3.5" />
              Signature Collection · Digital Invitations
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#242424] font-medium leading-[1.06]">
              Invitations That Feel Like an Experience.
            </h1>
            <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
              Celebrate weddings, birthdays, engagements, anniversaries, and
              cherished family milestones with a personalised digital invitation
              website designed uniquely for your story.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-[#242424] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#B9684B] transition-colors"
              >
                Explore Categories
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact?service=Digital%20Invitation%20Website"
                className="inline-flex items-center gap-2 rounded-full border border-[#B9684B] bg-white text-[#B9684B] px-7 py-3.5 text-sm font-semibold hover:bg-[#B9684B] hover:text-white transition-colors"
              >
                Request a Custom Invitation
              </Link>
            </div>
          </div>

          {/* 4-Feature Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INVITE_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl bg-white/95 border border-[#242424]/8 p-5 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3E5DE] text-[#B9684B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-sm text-[#242424]">
                      {feat.title}
                    </h2>
                    <p className="text-xs text-[#4A4642] mt-1 leading-relaxed">
                      {feat.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Invitation Categories Grid */}
      <section id="categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
              Browse by Occasion
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
              Digital Invitation Categories
            </h2>
            <p className="text-[#4A4642] mt-3 leading-relaxed">
              Choose an occasion to explore curated themes, sample layouts, and
              interactive live demos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <article
                key={cat.id}
                className="group flex flex-col rounded-3xl bg-[#F7F3ED] border border-[#242424]/10 overflow-hidden hover:border-[#B9684B]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[16/11] bg-white overflow-hidden relative">
                  {cat.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  )}
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-3xl text-[#242424] font-medium group-hover:text-[#B9684B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#4A4642] mt-2 leading-relaxed">
                    {cat.short_description}
                  </p>

                  {/* Subcategories list */}
                  <div className="mt-5 flex flex-wrap gap-1.5 flex-1 content-start">
                    {cat.subcategories.map((sub) => (
                      <span
                        key={sub}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#242424]/10 text-[#242424]/85"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>

                  {/* Category Buttons */}
                  <div className="mt-7 pt-5 border-t border-[#242424]/10 flex flex-wrap gap-3">
                    <Link
                      href={`/digital-invitations/${cat.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#242424] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[#B9684B] transition-colors"
                    >
                      View Designs
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span className="sr-only"> for {cat.name}</span>
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        "Digital Invitation Website"
                      )}&category=${encodeURIComponent(cat.name)}`}
                      className="flex-1 inline-flex items-center justify-center rounded-full border border-[#B9684B] bg-white text-[#B9684B] px-4 py-2.5 text-xs font-semibold hover:bg-[#B9684B] hover:text-white transition-colors"
                    >
                      Request This Design
                      <span className="sr-only"> for {cat.name}</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Invitation Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Demonstration Gallery
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
              Explore Sample Invitation Websites
            </h2>
            <p className="text-[#4A4642] mt-3 leading-relaxed">
              Search by theme, occasion, or style. All items below are curated
              sample designs created by Code &amp; कला to demonstrate what we
              can craft for your event.
            </p>
          </div>

          <PortfolioExplorer
            items={invitationSamples}
            initialType="invitation"
            hideTypeFilter
          />
        </div>
      </section>

      <HowItWorks />

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-[#F7F3ED] border-t border-[#242424]/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
              Good to Know
            </p>
            <h2 className="font-serif text-4xl text-[#242424] font-medium">
              Digital Invitation FAQs
            </h2>
          </div>
          <div className="space-y-4">
            {INVITATION_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-[#242424]/10 p-6"
              >
                <h3 className="font-serif text-2xl text-[#242424] font-medium">
                  {faq.question}
                </h3>
                <p className="text-sm text-[#4A4642] leading-relaxed mt-2">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
