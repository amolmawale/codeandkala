import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  getDashboardStats,
  getEnquiries,
  getInvitationCategories,
  getNewsletterSubscribers,
  getPortfolioItems,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [
    stats,
    enquiries,
    services,
    categories,
    portfolio,
    testimonials,
    settings,
    subscribers,
  ] = await Promise.all([
    getDashboardStats(),
    getEnquiries(),
    getServices(true),
    getInvitationCategories(),
    getPortfolioItems(),
    getTestimonials(false),
    getSiteSettings(),
    getNewsletterSubscribers(),
  ]);

  return NextResponse.json({
    admin: session,
    stats,
    enquiries,
    services,
    categories,
    portfolio,
    testimonials,
    settings,
    subscribers,
  });
}
