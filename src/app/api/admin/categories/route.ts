import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createInvitationCategory,
  getInvitationCategories,
} from "@/lib/db";
import { categorySchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ categories: await getInvitationCategories() });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category data" },
        { status: 400 }
      );
    }

    const category = await createInvitationCategory(parsed.data);
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to create category";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
