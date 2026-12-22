import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

function manifest() {
  return {
    specVersion: "1.0",
    host: {
      displayName: "Code & कला (Code & Kala)",
      identifier: "did:web:codeandkala.com",
      documentationUrl: `${getSiteUrl()}/llms.txt`,
    },
    entries: [],
  };
}

export function GET() {
  return Response.json(manifest(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
