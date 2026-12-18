import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import {
  getInvitationCategories,
  getInvitationCategoryBySlug,
  getPortfolioItems,
} from "@/lib/db";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { HowItWorks } from "@/components/HowItWorks";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getInvitationCategoryBySlug(slug);
  if (!category) {
    return buildPageMetadata({
      title: "Invitation Category Not Found",
      description: "The requested digital invitation category was not found.",
      path: `/digital-invitations/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: category.name,
    description: `${category.short_description} Customisable themes: ${category.subcategories.slice(0, 5).join(", ")}.`,
    path: `/digital-invitations/${category.slug}`,
    keywords: [
      category.name,
      `${category.name} website`,
      ...category.subcategories,
      "Code & कला",
      "Code & Kala",
    ],
    image: category.image_url,
  });
}

export default async function InvitationCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getInvitationCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [allCategories, designs] = await Promise.all([
    getInvitationCategories(),
    getPortfolioItems({
      type: "invitation",
      category_slug: category.slug,
    }),
  ]);
  const otherCategories = allCategories.filter((c) => c.slug !== category.slug);

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Digital Invitations", path: "/digital-invitations" },
          { name: category.name, path: `/digital-invitations/${category.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: `${category.name} Websites`,
          description: category.description,
          path: `/digital-invitations/${category.slug}`,
          serviceTypes: category.subcategories,
        })}
      />
      {/* Category Hero */}
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-14 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/digital-invitations"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4A4642] hover:text-[#B9684B] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Digital Invitations
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Digital Invitation Collection
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium leading-tight">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
                {category.description}
              </p>

              {/* Subcategory Pills */}
              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#4A4642] font-semibold mb-3">
                  Available Styles &amp; Themes
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      href={`/contact?service=${encodeURIComponent(
                        "Digital Invitation Website"
                      )}&category=${encodeURIComponent(
                        `${category.name} — ${sub}`
                      )}`}
                      className="px-3.5 py-2 rounded-full bg-white border border-[#242424]/12 text-xs font-medium text-[#242424] hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    "Digital Invitation Website"
                  )}&category=${encodeURIComponent(category.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#9B5238] transition-colors"
                >
                  Request This Design Style
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-[#242424]/10 p-3 shadow-md">
                {category.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full rounded-2xl aspect-[16/11] object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Designs for this Category */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-2">
              Curated Sample Designs
            </p>
            <h2 className="font-serif text-4xl text-[#242424] font-medium">
              {category.name} Showcase
            </h2>
            <p className="text-sm text-[#4A4642] mt-2">
              Every sample can be personalised with your colours, language,
              event schedule, photos, and RSVP options.
            </p>
          </div>

          <PortfolioExplorer
            items={designs}
            initialType="invitation"
            hideTypeFilter
            subcategories={category.subcategories}
          />
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 bg-white border-t border-[#242424]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-[#242424] font-medium mb-8">
            Explore Other Invitation Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherCategories.map((other) => (
              <Link
                key={other.id}
                href={`/digital-invitations/${other.slug}`}
                className="group rounded-2xl bg-[#F7F3ED] border border-[#242424]/8 p-5 hover:border-[#B9684B]/50 hover:bg-white transition-all"
              >
                <div className="font-serif text-2xl text-[#242424] group-hover:text-[#B9684B] transition-colors">
                  {other.name}
                </div>
                <p className="text-xs text-[#4A4642] mt-2 line-clamp-2">
                  {other.short_description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9684B] mt-4">
                  View Designs
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}
