"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CalendarHeart,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import { BrandWordmark } from "@/components/BrandWordmark";
import { ThemeToggle } from "@/components/ThemeToggle";
import type {
  EnquiryItem,
  EnquiryStatus,
  InvitationCategory,
  NewsletterSubscriber,
  PortfolioItem,
  PortfolioType,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from "@/lib/types";

interface DashboardData {
  stats: {
    totalEnquiries: number;
    newEnquiries: number;
    inProgressEnquiries: number;
    totalServices: number;
    totalCategories: number;
    totalPortfolio: number;
    totalSubscribers: number;
  };
  enquiries: EnquiryItem[];
  services: ServiceItem[];
  categories: InvitationCategory[];
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
  settings: SiteSettings;
  subscribers: NewsletterSubscriber[];
}

type TabKey =
  | "enquiries"
  | "services"
  | "categories"
  | "portfolio"
  | "testimonials"
  | "settings";

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
  "Cancelled",
];

function statusBadgeClass(status: EnquiryStatus) {
  switch (status) {
    case "New":
      return "bg-amber-100 text-amber-900 border-amber-200";
    case "Contacted":
      return "bg-sky-100 text-sky-900 border-sky-200";
    case "In Progress":
      return "bg-indigo-100 text-indigo-900 border-indigo-200";
    case "Completed":
      return "bg-emerald-100 text-emerald-900 border-emerald-200";
    case "Cancelled":
      return "bg-rose-100 text-rose-900 border-rose-200";
  }
}

export function AdminDashboardClient({
  admin,
  initialData,
}: {
  admin: { name: string; email: string; role: string };
  initialData: DashboardData;
}) {
  const router = useRouter();
  const [data, setData] = useState<DashboardData>(initialData);
  const [activeTab, setActiveTab] = useState<TabKey>("enquiries");
  const [toast, setToast] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [busy, setBusy] = useState(false);

  // Enquiry filters & notes
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Service form state
  const [serviceForm, setServiceForm] = useState({
    id: 0,
    slug: "",
    title: "",
    tagline: "",
    description: "",
    featuresText: "",
    icon_name: "Sparkles",
    href: "/services",
    image_url: "",
    sort_order: 1,
    is_active: true,
  });

  // Category form state
  const [catForm, setCatForm] = useState({
    id: 0,
    slug: "",
    name: "",
    short_description: "",
    description: "",
    subcategoriesText: "",
    image_url: "",
    accent_color: "#B9684B",
    sort_order: 1,
    is_featured: true,
  });

  // Portfolio form state
  const [portForm, setPortForm] = useState({
    id: 0,
    slug: "",
    title: "",
    type: "invitation" as PortfolioType,
    category_slug: "wedding",
    category_label: "Wedding Invitations",
    subcategory: "",
    short_description: "",
    description: "",
    image_url: "",
    demo_url: "",
    is_sample: true,
    is_featured: false,
    tagsText: "",
    sort_order: 10,
  });

  // Testimonial form state
  const [testForm, setTestForm] = useState({
    client_name: "",
    client_role: "",
    project_type: "Wedding Digital Invitation",
    quote: "",
    rating: 5,
    is_verified: true,
    is_published: true,
  });

  // Settings state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(
    initialData.settings
  );

  function notify(msg: string) {
    setErrorMsg("");
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  function showError(msg: string) {
    setToast("");
    setErrorMsg(msg);
  }

  async function refreshAll() {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const next = await res.json();
      setData(next);
      setSettingsForm(next.settings);
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function uploadImage(
    file: File,
    folder: "categories" | "portfolio"
  ): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Upload failed");
      return null;
    }
    notify("Image uploaded successfully.");
    return json.url as string;
  }

  // ---- Enquiries handlers ----
  async function updateEnquiryStatus(
    id: number,
    status: EnquiryStatus,
    admin_notes?: string | null
  ) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, admin_notes }),
    });
    if (!res.ok) {
      showError("Failed to update enquiry.");
      return;
    }
    await refreshAll();
    notify(`Enquiry #${id} updated to ${status}.`);
  }

  async function removeEnquiry(id: number) {
    if (!confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await refreshAll();
      notify("Enquiry deleted.");
    }
  }

  // ---- Services handlers ----
  async function saveService(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: serviceForm.slug,
      title: serviceForm.title,
      tagline: serviceForm.tagline,
      description: serviceForm.description,
      features: serviceForm.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      icon_name: serviceForm.icon_name,
      href: serviceForm.href,
      image_url: serviceForm.image_url,
      sort_order: Number(serviceForm.sort_order) || 0,
      is_active: serviceForm.is_active,
    };

    const url = serviceForm.id
      ? `/api/admin/services/${serviceForm.id}`
      : "/api/admin/services";
    const method = serviceForm.id ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Failed to save service.");
      return;
    }
    setServiceForm({
      id: 0,
      slug: "",
      title: "",
      tagline: "",
      description: "",
      featuresText: "",
      icon_name: "Sparkles",
      href: "/services",
      image_url: "",
      sort_order: 1,
      is_active: true,
    });
    await refreshAll();
    notify("Service saved.");
  }

  async function removeService(id: number) {
    if (!confirm("Delete this service?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      await refreshAll();
      notify("Service deleted.");
    }
  }

  // ---- Categories handlers ----
  async function saveCategory(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: catForm.slug,
      name: catForm.name,
      short_description: catForm.short_description,
      description: catForm.description,
      subcategories: catForm.subcategoriesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      image_url: catForm.image_url,
      accent_color: catForm.accent_color,
      sort_order: Number(catForm.sort_order) || 0,
      is_featured: catForm.is_featured,
    };

    const url = catForm.id
      ? `/api/admin/categories/${catForm.id}`
      : "/api/admin/categories";
    const method = catForm.id ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Failed to save category.");
      return;
    }
    setCatForm({
      id: 0,
      slug: "",
      name: "",
      short_description: "",
      description: "",
      subcategoriesText: "",
      image_url: "",
      accent_color: "#B9684B",
      sort_order: 1,
      is_featured: true,
    });
    await refreshAll();
    notify("Invitation category saved.");
  }

  async function removeCategory(id: number) {
    if (!confirm("Delete this invitation category?")) return;
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await refreshAll();
      notify("Category deleted.");
    }
  }

  // ---- Portfolio handlers ----
  async function savePortfolio(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      slug: portForm.slug,
      title: portForm.title,
      type: portForm.type,
      category_slug: portForm.category_slug,
      category_label: portForm.category_label,
      subcategory: portForm.subcategory,
      short_description: portForm.short_description,
      description: portForm.description,
      image_url: portForm.image_url,
      demo_url: portForm.demo_url.trim() || null,
      is_sample: portForm.is_sample,
      is_featured: portForm.is_featured,
      tags: portForm.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      palette: ["#F7F3ED", "#B9684B", "#242424"],
      sort_order: Number(portForm.sort_order) || 0,
    };

    const url = portForm.id
      ? `/api/admin/portfolio/${portForm.id}`
      : "/api/admin/portfolio";
    const method = portForm.id ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Failed to save portfolio item.");
      return;
    }
    setPortForm({
      id: 0,
      slug: "",
      title: "",
      type: "invitation",
      category_slug: "wedding",
      category_label: "Wedding Invitations",
      subcategory: "",
      short_description: "",
      description: "",
      image_url: "",
      demo_url: "",
      is_sample: true,
      is_featured: false,
      tagsText: "",
      sort_order: 10,
    });
    await refreshAll();
    notify("Portfolio / design item saved.");
  }

  async function removePortfolio(id: number) {
    if (!confirm("Delete this portfolio design?")) return;
    const res = await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
    if (res.ok) {
      await refreshAll();
      notify("Portfolio item deleted.");
    }
  }

  // ---- Testimonials handlers ----
  async function saveTestimonial(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testForm),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Failed to save testimonial.");
      return;
    }
    setTestForm({
      client_name: "",
      client_role: "",
      project_type: "Wedding Digital Invitation",
      quote: "",
      rating: 5,
      is_verified: true,
      is_published: true,
    });
    await refreshAll();
    notify("Verified testimonial added.");
  }

  async function toggleTestimonialPublish(item: TestimonialItem) {
    const res = await fetch(`/api/admin/testimonials/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !item.is_published }),
    });
    if (res.ok) {
      await refreshAll();
      notify("Testimonial visibility updated.");
    }
  }

  async function removeTestimonial(id: number) {
    if (!confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await refreshAll();
      notify("Testimonial deleted.");
    }
  }

  // ---- Settings handler ----
  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsForm),
    });
    const json = await res.json();
    if (!res.ok) {
      showError(json.error || "Failed to save settings.");
      return;
    }
    await refreshAll();
    notify("Website content, banners & contact details updated!");
  }

  const filteredEnquiries =
    statusFilter === "All"
      ? data.enquiries
      : data.enquiries.filter((e) => e.status === statusFilter);

  const tabs: Array<{ key: TabKey; label: string; icon: typeof Inbox }> = [
    { key: "enquiries", label: `Enquiries (${data.enquiries.length})`, icon: Inbox },
    { key: "categories", label: "Invitation Categories", icon: CalendarHeart },
    { key: "portfolio", label: "Designs & Portfolio", icon: Layers },
    { key: "services", label: "Services", icon: Briefcase },
    { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    { key: "settings", label: "Content & Contact", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#242424]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#242424] text-[#F7F3ED] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="rounded-lg bg-white p-1 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpg"
                alt="Code & कला logo"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5 truncate">
                <BrandWordmark
                  name="Code & कला"
                  className="text-base sm:text-lg text-white"
                />
                <span className="text-xs text-[#F7F3ED]/55 font-medium">
                  Admin
                </span>
              </div>
              <div className="text-[11px] text-[#F7F3ED]/60 truncate">
                {admin.name} · {admin.email}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle variant="dark-surface" />
            <button
              type="button"
              onClick={refreshAll}
              disabled={busy}
              aria-label="Refresh dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20 transition-colors"
            >
              <span className="hidden sm:inline">View Live Site</span>
              <span className="sm:hidden">Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B9684B] text-white px-3 py-1.5 text-xs font-semibold hover:bg-[#9B5238] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Notifications */}
        {toast && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {toast}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
            {errorMsg}
          </div>
        )}

        {/* Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { label: "Total Enquiries", val: data.stats.totalEnquiries },
            { label: "New Enquiries", val: data.stats.newEnquiries },
            { label: "In Progress", val: data.stats.inProgressEnquiries },
            { label: "Categories", val: data.stats.totalCategories },
            { label: "Portfolio Items", val: data.stats.totalPortfolio },
            { label: "Newsletter", val: data.stats.totalSubscribers },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white border border-[#242424]/10 p-4"
            >
              <div className="text-[11px] uppercase tracking-wider text-[#4A4642]">
                {stat.label}
              </div>
              <div className="font-serif text-3xl text-[#242424] mt-1">
                {stat.val}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto border-b border-[#242424]/10 pb-3 sm:pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.key
                    ? "bg-[#242424] text-white"
                    : "bg-white border border-[#242424]/10 text-[#4A4642] hover:text-[#B9684B]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === "enquiries" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-3xl flex items-center gap-2">
                <LayoutDashboard className="w-6 h-6 text-[#B9684B]" />
                Customer Enquiries
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {["All", ...ENQUIRY_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                      statusFilter === st
                        ? "bg-[#B9684B] text-white"
                        : "bg-white border border-[#242424]/10 text-[#4A4642]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#242424]/10 p-12 text-center text-sm text-[#4A4642]">
                No customer enquiries found for this filter yet. Submissions
                from the Contact Us page will appear here immediately.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="rounded-3xl bg-white border border-[#242424]/10 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-serif text-2xl text-[#242424]">
                            {enq.full_name}
                          </h3>
                          <span
                            className={`text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ${statusBadgeClass(
                              enq.status
                            )}`}
                          >
                            {enq.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A4642] mt-1">
                          {enq.email} · WhatsApp: {enq.whatsapp} · Submitted{" "}
                          {enq.created_at}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`https://wa.me/${enq.whatsapp.replace(
                            /\D/g,
                            ""
                          )}?text=${encodeURIComponent(
                            `Hello ${enq.full_name}, thank you for contacting Code & कला regarding ${enq.service_required}!`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-3.5 py-1.5 text-xs font-semibold hover:bg-emerald-700"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Reply WhatsApp
                        </a>

                        <select
                          aria-label={`Update status for ${enq.full_name}`}
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiryStatus(
                              enq.id,
                              e.target.value as EnquiryStatus,
                              enq.admin_notes
                            )
                          }
                          className="rounded-full bg-[#F7F3ED] border border-[#242424]/15 px-3 py-1.5 text-xs font-semibold"
                        >
                          {ENQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => removeEnquiry(enq.id)}
                          aria-label="Delete enquiry"
                          className="p-2 rounded-full text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-[#F7F3ED] rounded-2xl p-4">
                      <div>
                        <span className="text-[#4A4642] block">Service</span>
                        <span className="font-semibold">
                          {enq.service_required}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#4A4642] block">
                          Invitation Category
                        </span>
                        <span className="font-semibold">
                          {enq.invitation_category || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#4A4642] block">Event Date</span>
                        <span className="font-semibold">
                          {enq.event_date || "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#4A4642] block">Budget</span>
                        <span className="font-semibold">
                          {enq.budget_range || "—"}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#242424] leading-relaxed">
                      {enq.project_description}
                    </p>

                    {enq.reference_image_url ? (
                      <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#F7F3ED] border border-[#242424]/10 p-3">
                        <a
                          href={enq.reference_image_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={enq.reference_image_url}
                            alt={`Reference uploaded by ${enq.full_name}`}
                            className="w-24 h-24 rounded-xl object-cover border border-[#242424]/15 hover:opacity-90 transition-opacity"
                          />
                        </a>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                            Uploaded Reference Image
                          </div>
                          <a
                            href={enq.reference_image_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#B9684B] underline font-medium"
                          >
                            Open Full Image
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-[#4A4642]/80">
                        Reference Image: None uploaded
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: INVITATION CATEGORIES */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={saveCategory}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#242424]/10 p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl">
                {catForm.id ? "Edit Invitation Category" : "Add Invitation Category"}
              </h2>
              <input
                required
                placeholder="Category Name (e.g., Wedding Invitations)"
                value={catForm.name}
                onChange={(e) =>
                  setCatForm({
                    ...catForm,
                    name: e.target.value,
                    slug:
                      catForm.id === 0
                        ? e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "")
                        : catForm.slug,
                  })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="URL Slug (e.g., wedding)"
                value={catForm.slug}
                onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })}
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Short Description"
                value={catForm.short_description}
                onChange={(e) =>
                  setCatForm({ ...catForm, short_description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Full Category Description"
                value={catForm.description}
                onChange={(e) =>
                  setCatForm({ ...catForm, description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Subcategories (comma-separated, e.g., Royal Wedding, Floral Wedding)"
                value={catForm.subcategoriesText}
                onChange={(e) =>
                  setCatForm({ ...catForm, subcategoriesText: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <div className="space-y-2">
                <input
                  placeholder="Image URL (or upload below)"
                  value={catForm.image_url}
                  onChange={(e) =>
                    setCatForm({ ...catForm, image_url: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#B9684B]">
                  <ImagePlus className="w-4 h-4" />
                  Upload Category Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImage(f, "categories");
                      if (url) setCatForm((prev) => ({ ...prev, image_url: url }));
                    }}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#242424] text-white py-2.5 text-xs font-semibold hover:bg-[#B9684B]"
                >
                  <Save className="w-4 h-4" />
                  {catForm.id ? "Update Category" : "Create Category"}
                </button>
                {catForm.id !== 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setCatForm({
                        id: 0,
                        slug: "",
                        name: "",
                        short_description: "",
                        description: "",
                        subcategoriesText: "",
                        image_url: "",
                        accent_color: "#B9684B",
                        sort_order: 1,
                        is_featured: true,
                      })
                    }
                    className="rounded-full border border-[#242424]/20 px-4 py-2.5 text-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {data.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-white border border-[#242424]/10 p-5 flex flex-col sm:flex-row gap-4 justify-between"
                >
                  <div className="flex gap-4">
                    {cat.image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cat.image_url}
                        alt={cat.name}
                        className="w-20 h-16 rounded-xl object-cover border border-[#242424]/10 shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-serif text-xl">{cat.name}</h3>
                      <p className="text-xs text-[#4A4642]">
                        /digital-invitations/{cat.slug} · {cat.subcategories.length}{" "}
                        styles
                      </p>
                      <p className="text-xs text-[#4A4642] mt-1">
                        {cat.short_description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setCatForm({
                          id: cat.id,
                          slug: cat.slug,
                          name: cat.name,
                          short_description: cat.short_description,
                          description: cat.description,
                          subcategoriesText: cat.subcategories.join(", "),
                          image_url: cat.image_url,
                          accent_color: cat.accent_color,
                          sort_order: cat.sort_order,
                          is_featured: cat.is_featured,
                        })
                      }
                      className="rounded-full border border-[#242424]/15 px-3 py-1.5 text-xs font-medium hover:border-[#B9684B]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCategory(cat.id)}
                      className="rounded-full border border-rose-200 text-rose-600 px-3 py-1.5 text-xs font-medium hover:bg-rose-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PORTFOLIO & INVITATION DESIGNS */}
        {activeTab === "portfolio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={savePortfolio}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#242424]/10 p-6 space-y-3.5"
            >
              <h2 className="font-serif text-2xl">
                {portForm.id ? "Edit Design / Project" : "Add Design / Project"}
              </h2>
              <input
                required
                placeholder="Design Title"
                value={portForm.title}
                onChange={(e) =>
                  setPortForm({
                    ...portForm,
                    title: e.target.value,
                    slug:
                      portForm.id === 0
                        ? e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "")
                        : portForm.slug,
                  })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Slug"
                  value={portForm.slug}
                  onChange={(e) =>
                    setPortForm({ ...portForm, slug: e.target.value })
                  }
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
                <select
                  value={portForm.type}
                  onChange={(e) =>
                    setPortForm({
                      ...portForm,
                      type: e.target.value as PortfolioType,
                    })
                  }
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3 py-2.5 text-sm"
                >
                  <option value="invitation">Digital Invitation</option>
                  <option value="website">Website Design</option>
                  <option value="branding">Branding &amp; Graphic</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Category Slug (e.g., wedding)"
                  value={portForm.category_slug}
                  onChange={(e) =>
                    setPortForm({ ...portForm, category_slug: e.target.value })
                  }
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Category Label (e.g., Wedding Invitations)"
                  value={portForm.category_label}
                  onChange={(e) =>
                    setPortForm({ ...portForm, category_label: e.target.value })
                  }
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <input
                required
                placeholder="Subcategory / Style (e.g., Royal Wedding)"
                value={portForm.subcategory}
                onChange={(e) =>
                  setPortForm({ ...portForm, subcategory: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Short Description"
                value={portForm.short_description}
                onChange={(e) =>
                  setPortForm({ ...portForm, short_description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Full Description"
                value={portForm.description}
                onChange={(e) =>
                  setPortForm({ ...portForm, description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="Live Demo URL (optional, e.g., /demo/royal-udaipur-wedding or https://...)"
                value={portForm.demo_url}
                onChange={(e) =>
                  setPortForm({ ...portForm, demo_url: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="Tags (comma-separated)"
                value={portForm.tagsText}
                onChange={(e) =>
                  setPortForm({ ...portForm, tagsText: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <div className="space-y-1.5">
                <input
                  placeholder="Preview Image URL (or upload below)"
                  value={portForm.image_url}
                  onChange={(e) =>
                    setPortForm({ ...portForm, image_url: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#B9684B]">
                  <ImagePlus className="w-4 h-4" />
                  Upload Preview Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImage(f, "portfolio");
                      if (url) setPortForm((prev) => ({ ...prev, image_url: url }));
                    }}
                  />
                </label>
              </div>
              <div className="flex items-center gap-5 text-xs">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={portForm.is_sample}
                    onChange={(e) =>
                      setPortForm({ ...portForm, is_sample: e.target.checked })
                    }
                  />
                  Label as Sample Design
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={portForm.is_featured}
                    onChange={(e) =>
                      setPortForm({ ...portForm, is_featured: e.target.checked })
                    }
                  />
                  Feature on Homepage
                </label>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#242424] text-white py-2.5 text-xs font-semibold hover:bg-[#B9684B]"
              >
                <Plus className="w-4 h-4" />
                {portForm.id ? "Update Portfolio Item" : "Add Portfolio Item"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {data.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#242424]/10 p-4 flex flex-col sm:flex-row justify-between gap-4"
                >
                  <div className="flex gap-3.5">
                    {item.image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-20 h-16 rounded-xl object-cover border border-[#242424]/10 shrink-0"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-xl">{item.title}</h3>
                        {item.is_featured && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F3E5DE] text-[#B9684B] font-semibold">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4A4642]">
                        {item.category_label} · {item.subcategory}
                        {item.demo_url ? ` · Demo: ${item.demo_url}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setPortForm({
                          id: item.id,
                          slug: item.slug,
                          title: item.title,
                          type: item.type,
                          category_slug: item.category_slug,
                          category_label: item.category_label,
                          subcategory: item.subcategory,
                          short_description: item.short_description,
                          description: item.description,
                          image_url: item.image_url,
                          demo_url: item.demo_url || "",
                          is_sample: item.is_sample,
                          is_featured: item.is_featured,
                          tagsText: item.tags.join(", "),
                          sort_order: item.sort_order,
                        })
                      }
                      className="rounded-full border border-[#242424]/15 px-3 py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removePortfolio(item.id)}
                      className="rounded-full border border-rose-200 text-rose-600 px-3 py-1.5 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === "services" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={saveService}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#242424]/10 p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl">
                {serviceForm.id ? "Edit Service" : "Add Service"}
              </h2>
              <input
                required
                placeholder="Service Title"
                value={serviceForm.title}
                onChange={(e) =>
                  setServiceForm({
                    ...serviceForm,
                    title: e.target.value,
                    slug:
                      serviceForm.id === 0
                        ? e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "")
                        : serviceForm.slug,
                  })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Slug"
                value={serviceForm.slug}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, slug: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Tagline"
                value={serviceForm.tagline}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, tagline: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Service Description"
                value={serviceForm.description}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, description: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Features (one per line)"
                value={serviceForm.featuresText}
                onChange={(e) =>
                  setServiceForm({
                    ...serviceForm,
                    featuresText: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="Destination Link (e.g., /services/website-development)"
                value={serviceForm.href}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, href: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="Image URL"
                value={serviceForm.image_url}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, image_url: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#242424] text-white py-2.5 text-xs font-semibold hover:bg-[#B9684B]"
              >
                {serviceForm.id ? "Update Service" : "Create Service"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {data.services.map((srv) => (
                <div
                  key={srv.id}
                  className="rounded-2xl bg-white border border-[#242424]/10 p-5 flex justify-between gap-4"
                >
                  <div>
                    <h3 className="font-serif text-2xl">{srv.title}</h3>
                    <p className="text-xs text-[#4A4642] mt-1">{srv.tagline}</p>
                    <p className="text-xs text-[#B9684B] mt-2">
                      {srv.features.join(" · ")}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setServiceForm({
                          id: srv.id,
                          slug: srv.slug,
                          title: srv.title,
                          tagline: srv.tagline,
                          description: srv.description,
                          featuresText: srv.features.join("\n"),
                          icon_name: srv.icon_name,
                          href: srv.href,
                          image_url: srv.image_url,
                          sort_order: srv.sort_order,
                          is_active: srv.is_active,
                        })
                      }
                      className="rounded-full border border-[#242424]/15 px-3 py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeService(srv.id)}
                      className="rounded-full border border-rose-200 text-rose-600 px-3 py-1.5 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {activeTab === "testimonials" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={saveTestimonial}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#242424]/10 p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl">Add Genuine Client Feedback</h2>
              <p className="text-xs text-[#4A4642] bg-[#F7F3ED] rounded-xl p-3">
                Code &amp; कला only displays verified, genuine client feedback.
                The homepage testimonials section stays hidden until you publish
                a real review here.
              </p>
              <input
                required
                placeholder="Client Name"
                value={testForm.client_name}
                onChange={(e) =>
                  setTestForm({ ...testForm, client_name: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Role / City (e.g., Bride & Groom, Pune)"
                value={testForm.client_role}
                onChange={(e) =>
                  setTestForm({ ...testForm, client_role: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Project Type"
                value={testForm.project_type}
                onChange={(e) =>
                  setTestForm({ ...testForm, project_type: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Genuine customer quote…"
                value={testForm.quote}
                onChange={(e) =>
                  setTestForm({ ...testForm, quote: e.target.value })
                }
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#242424] text-white py-2.5 text-xs font-semibold hover:bg-[#B9684B]"
              >
                Save Verified Testimonial
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {data.testimonials.length === 0 ? (
                <div className="rounded-3xl bg-white border border-[#242424]/10 p-10 text-center text-sm text-[#4A4642]">
                  No testimonials published yet. Add genuine client feedback as
                  you complete projects.
                </div>
              ) : (
                data.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-white border border-[#242424]/10 p-5 space-y-2"
                  >
                    <p className="text-sm italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-xs text-[#4A4642]">
                        <strong>{t.client_name}</strong> · {t.client_role} (
                        {t.project_type})
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => toggleTestimonialPublish(t)}
                          className="rounded-full border border-[#242424]/15 px-3 py-1 text-xs"
                        >
                          {t.is_published ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTestimonial(t.id)}
                          className="rounded-full border border-rose-200 text-rose-600 px-3 py-1 text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: SITE CONTENT, BANNERS, CONTACT & SOCIAL LINKS */}
        {activeTab === "settings" && (
          <form
            onSubmit={saveSettings}
            className="rounded-3xl bg-white border border-[#242424]/10 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424]/10 pb-4">
              <div>
                <h2 className="font-serif text-3xl">
                  Website Content, Banners &amp; Contact Details
                </h2>
                <p className="text-xs text-[#4A4642] mt-1">
                  Updates apply immediately across the live Code &amp; कला
                  website.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#B9684B] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#9B5238]"
              >
                <Save className="w-4 h-4" />
                Save All Changes
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Top Announcement Banner
                </label>
                <input
                  value={settingsForm.announcement_banner}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      announcement_banner: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Hero Badge Text
                </label>
                <input
                  value={settingsForm.hero_badge}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      hero_badge: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Homepage Hero Headline
                </label>
                <input
                  value={settingsForm.hero_headline}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      hero_headline: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Homepage Supporting Text
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.hero_subheadline}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      hero_subheadline: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  About Us Body Copy
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.about_body}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      about_body: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settingsForm.contact_email}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      contact_email: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  WhatsApp Number (digits with country code)
                </label>
                <input
                  value={settingsForm.whatsapp_number}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      whatsapp_number: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  WhatsApp Display Format
                </label>
                <input
                  value={settingsForm.whatsapp_display}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      whatsapp_display: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Location
                </label>
                <input
                  value={settingsForm.location}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      location: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Instagram URL
                </label>
                <input
                  value={settingsForm.instagram_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      instagram_url: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Behance URL
                </label>
                <input
                  value={settingsForm.behance_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      behance_url: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Pinterest URL
                </label>
                <input
                  value={settingsForm.pinterest_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      pinterest_url: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  LinkedIn URL
                </label>
                <input
                  value={settingsForm.linkedin_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      linkedin_url: e.target.value,
                    })
                  }
                  className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
