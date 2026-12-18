import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms of service governing creative digital invitations, website development, and branding projects with Code & कला (Code & Kala).",
  path: "/terms-and-conditions",
});

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <section className="py-16 lg:py-22 px-4 sm:px-6 lg:px-8">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#242424]/10 p-8 sm:p-12 space-y-6">
        <div className="border-b border-[#242424]/10 pb-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B9684B] font-semibold">
            Legal &amp; Service Terms
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium mt-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-[#4A4642] mt-2">
            Last updated: December 2026 · {settings.brand_name}
          </p>
        </div>

        <div className="space-y-5 text-sm text-[#4A4642] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              1. Scope of Services
            </h2>
            <p>
              {settings.brand_name} provides custom digital invitation websites,
              website development, and graphic design &amp; branding services.
              Exact deliverables, timelines, revision rounds, and pricing are
              confirmed in writing before project kickoff.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              2. Sample &amp; Demonstration Designs
            </h2>
            <p>
              Designs displayed in our Invitation Gallery and Portfolio marked
              as &ldquo;Sample Design&rdquo; are demonstration concepts created
              by {settings.brand_name} to illustrate aesthetic direction and
              functionality. Final client projects are customised individually.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              3. Client Content &amp; Approvals
            </h2>
            <p>
              Clients are responsible for providing accurate event dates, venue
              addresses, names, text, and rights-cleared photography. Turnaround
              timelines begin once required content and advance confirmation are
              received.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              4. Intellectual Property
            </h2>
            <p>
              Upon full payment, clients receive full usage rights to their
              final delivered website, digital invitation, or brand assets as
              specified in the project agreement. {settings.brand_name} retains
              the right to display completed work in its portfolio only with
              client consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-[#242424]">
              5. Questions
            </h2>
            <p>
              If you have any questions about these terms, please contact us at{" "}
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
