export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type PortfolioType = "invitation" | "website" | "branding";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: "owner" | "admin";
  created_at: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon_name: string;
  href: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface InvitationCategory {
  id: number;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  subcategories: string[];
  image_url: string;
  accent_color: string;
  sort_order: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface PortfolioItem {
  id: number;
  slug: string;
  title: string;
  type: PortfolioType;
  category_slug: string;
  category_label: string;
  subcategory: string;
  short_description: string;
  description: string;
  image_url: string;
  demo_url: string | null;
  is_sample: boolean;
  is_featured: boolean;
  tags: string[];
  palette: string[];
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface EnquiryItem {
  id: number;
  full_name: string;
  email: string;
  whatsapp: string;
  service_required: string;
  invitation_category: string | null;
  event_date: string | null;
  budget_range: string | null;
  project_description: string;
  reference_image_url: string | null;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface TestimonialItem {
  id: number;
  client_name: string;
  client_role: string;
  project_type: string;
  quote: string;
  rating: number;
  is_verified: boolean;
  is_published: boolean;
  created_at: string;
}

export interface SiteSettings {
  brand_name: string;
  tagline: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_badge: string;
  about_headline: string;
  about_body: string;
  announcement_banner: string;
  contact_email: string;
  whatsapp_number: string;
  whatsapp_display: string;
  location: string;
  working_hours: string;
  instagram_url: string;
  behance_url: string;
  pinterest_url: string;
  linkedin_url: string;
  youtube_url: string;
}

export interface NewsletterSubscriber {
  id: number;
  email: string;
  created_at: string;
}
