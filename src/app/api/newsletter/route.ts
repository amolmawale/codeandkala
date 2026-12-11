import { NextRequest, NextResponse } from "next/server";
import { addNewsletterSubscriber } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rate = checkRateLimit(`newsletter:${ip}`, 10, 60_000 * 5);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const { alreadySubscribed } = await addNewsletterSubscriber(
      parsed.data.email
    );
    return NextResponse.json(
      {
        message: alreadySubscribed
          ? "You're already on the CODE & KALA journal list!"
          : "Welcome to CODE & KALA! You've been subscribed to design notes & seasonal launches.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
