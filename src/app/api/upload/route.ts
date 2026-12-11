import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveUploadedImage } from "@/lib/upload";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rate = checkRateLimit(`upload:${ip}`, 20, 60_000 * 5);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many uploads. Please wait a moment." },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "references");

    if (!file || typeof file === "string" || file.size <= 0) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    let folder: "references" | "categories" | "portfolio" = "references";
    if (folderRaw === "categories" || folderRaw === "portfolio") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      folder = folderRaw;
    }

    const saved = await saveUploadedImage(file, folder);
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
