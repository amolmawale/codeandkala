import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoInvitationView } from "@/components/DemoInvitationView";
import { JsonLd } from "@/components/JsonLd";
import { DEMOS } from "@/lib/demos";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = DEMOS[slug];
  if (!demo) {
    return buildPageMetadata({
      title: "Demo Not Found",
      description: "The requested sample invitation demo was not found.",
      path: `/demo/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${demo.headline} — Live Sample Demo`,
    description: `${demo.categoryName} sample by Code & कला: ${demo.storyText}`,
    path: `/demo/${slug}`,
    keywords: [
      demo.categoryName,
      "digital invitation live demo",
      "Code & कला sample invitation",
    ],
  });
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = DEMOS[slug];
  if (!demo) {
    notFound();
  }
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Digital Invitations", path: "/digital-invitations" },
          { name: demo.headline, path: `/demo/${slug}` },
        ])}
      />
      <DemoInvitationView demo={demo} />
    </>
  );
}
