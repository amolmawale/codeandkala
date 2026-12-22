import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { getSiteSettings } from "@/lib/db";
import { EnquiryForm } from "@/components/EnquiryForm";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Start your digital invitation website, custom website development, or brand identity project with Code & कला (Code & Kala). Fast WhatsApp and email response.",
  path: "/contact",
  keywords: [
    "contact Code & Kala",
    "order digital wedding invitation",
    "website development enquiry India",
  ],
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    category?: string;
    design?: string;
  }>;
}) {
  const params = await searchParams;
  const settings = await getSiteSettings();
  const whatsappUrl = `https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello Code & कला! I would like to enquire about a project."
  )}`;

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <section className="bg-[#F7F3ED] bg-kala-pattern border-b border-[#242424]/8 py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#B9684B]/25 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Contact &amp; Project Enquiry
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242424] font-medium">
            Let&apos;s Bring Your Idea to Life.
          </h1>
          <p className="text-base sm:text-lg text-[#4A4642] leading-relaxed">
            Tell us about your upcoming celebration, business website, or brand
            identity. We respond promptly via WhatsApp and email.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-8">
            <EnquiryForm
              defaultService={params.service || ""}
              defaultCategory={params.category || ""}
              defaultDesign={params.design || ""}
            />
          </div>

          {/* Right Direct Contact Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="ck-on-dark rounded-3xl bg-[#242424] text-[#F7F3ED] p-7 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#B9684B] font-semibold">
                  Direct Channels
                </p>
                <h2 className="font-serif text-3xl text-white mt-1">
                  Prefer a Quick Chat?
                </h2>
                <p className="text-sm text-[#F7F3ED]/75 mt-2 leading-relaxed">
                  Reach out directly on WhatsApp or email—ideal for urgent
                  wedding or event timelines.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl bg-[#B9684B] text-white p-4 hover:bg-[#9B5238] transition-colors"
              >
                <MessageCircle className="w-6 h-6 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-85">
                    WhatsApp Us
                  </div>
                  <div className="font-semibold text-sm">
                    {settings.whatsapp_display}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-3.5 rounded-2xl bg-white/10 border border-white/15 p-4 hover:border-[#B9684B] transition-colors"
              >
                <Mail className="w-6 h-6 text-[#B9684B] shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#F7F3ED]/65">
                    Email Studio
                  </div>
                  <div className="font-semibold text-sm text-white break-all">
                    {settings.contact_email}
                  </div>
                </div>
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-[#242424]/10 p-7 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B9684B] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-[#242424]">
                    Studio Location
                  </div>
                  <p className="text-sm text-[#4A4642] mt-0.5">
                    {settings.location}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#B9684B] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-[#242424]">
                    Working Hours
                  </div>
                  <p className="text-sm text-[#4A4642] mt-0.5">
                    {settings.working_hours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
