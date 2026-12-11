import { NextRequest, NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { saveUploadedImage } from "@/lib/upload";
import { enquiryCreateSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rate = checkRateLimit(`enquiry:${ip}`, 8, 60_000 * 5);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please try again in ${rate.resetInSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, unknown> = {};
    let uploadedImageUrl: string | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      payload = {
        full_name: String(formData.get("full_name") || ""),
        email: String(formData.get("email") || ""),
        whatsapp: String(formData.get("whatsapp") || ""),
        service_required: String(formData.get("service_required") || ""),
        invitation_category: String(formData.get("invitation_category") || ""),
        event_date: String(formData.get("event_date") || ""),
        budget_range: String(formData.get("budget_range") || ""),
        project_description: String(formData.get("project_description") || ""),
        company_website: String(formData.get("company_website") || ""),
      };

      const file = formData.get("reference_image");
      if (file && typeof file !== "string" && file.size > 0) {
        const saved = await saveUploadedImage(file, "references");
        uploadedImageUrl = saved.url;
      }
    } else {
      payload = (await request.json()) as Record<string, unknown>;
    }

    const parsed = enquiryCreateSchema.safeParse(payload);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Please check the form fields.";
      return NextResponse.json(
        { error: firstError, issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const enquiry = await createEnquiry({
      full_name: data.full_name,
      email: data.email,
      whatsapp: data.whatsapp,
      service_required: data.service_required,
      invitation_category: data.invitation_category || null,
      event_date: data.event_date || null,
      budget_range: data.budget_range || null,
      project_description: data.project_description,
      reference_image_url: uploadedImageUrl || data.reference_image_url || null,
    });

    return NextResponse.json(
      {
        message:
          "Thank you! Your enquiry has been received. Our team will reach out shortly via WhatsApp or email.",
        enquiry: { id: enquiry.id, created_at: enquiry.created_at },
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit enquiry.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
