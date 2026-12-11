import { redirect } from "next/navigation";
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
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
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

  return (
    <AdminDashboardClient
      admin={{
        name: session.name,
        email: session.email,
        role: session.role,
      }}
      initialData={{
        stats,
        enquiries,
        services,
        categories,
        portfolio,
        testimonials,
        settings,
        subscribers,
      }}
    />
  );
}
