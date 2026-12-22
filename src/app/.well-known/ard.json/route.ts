export const dynamic = "force-static";

const MANIFEST = {
  specVersion: "1.0",
  host: {
    displayName: "Code & कला (Code & Kala)",
    identifier: "did:web:codeandkala.com",
    documentationUrl: "https://codeandkala.com/llms.txt",
  },
  entries: [],
};

export function GET() {
  return Response.json(MANIFEST, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
