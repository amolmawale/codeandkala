import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Code & कला (Code & Kala) collects, uses, and protects your personal and project information.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#242424]/10 p-8 sm:p-12 space-y-6">
        <div className="border-b border-[#242424]/10 pb-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B9684B] font-semibold">
            Legal &amp; Trust
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium mt-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#4A4642] mt-2">
            Last updated: December 2026 · {settings.brand_name}
          </p>
        </div>

        <div className="space-y-5 text-sm text-[#4A4642] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry, subscribe to our newsletter, or
              contact {settings.brand_name}, we collect the information you
              voluntarily provide, such as your full name, email address,
              WhatsApp number, event or project details, and any reference
              images you choose to upload.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information strictly to respond to your project
              enquiries, prepare proposals, design and deliver your digital
              invitation or website, and share studio updates if you opt in to
              our newsletter. We never sell or rent your personal data to third
              parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              3. Uploaded Reference Images &amp; Event Media
            </h2>
            <p>
              Reference images uploaded through our enquiry form are stored
              securely and accessed only by authorised {settings.brand_name}{" "}
              team members for the purpose of understanding your design
              preferences. You may request deletion of your files at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              4. Data Security &amp; Cookies
            </h2>
            <p>
              We use secure HTTP-only cookies exclusively for administrative
              authentication and apply standard technical safeguards to protect
              stored enquiries and uploaded files.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              5. Contact &amp; Deletion Requests
            </h2>
            <p>
              To access, correct, or request deletion of your personal data,
              please email us at{" "}
              <a
                href={`mailto:${settings.contact_email}`}
                className="text-[#B9684B] underline"
              >
                {settings.contact_email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </section>
  );
}
