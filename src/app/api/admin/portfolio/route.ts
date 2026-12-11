import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createPortfolioItem, getPortfolioItems } from "@/lib/db";
import { portfolioSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ items: await getPortfolioItems() });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = portfolioSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid portfolio item" },
        { status: 400 }
      );
    }
    const item = await createPortfolioItem(parsed.data);
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to create portfolio item";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
