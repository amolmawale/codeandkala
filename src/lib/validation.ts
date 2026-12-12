import { z } from "zod";

export const enquiryStatuses = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

export const enquiryCreateSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  whatsapp: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp number.")
    .max(25, "WhatsApp number is too long.")
    .regex(/^[+\d\s()-]+$/, "WhatsApp number contains invalid characters."),
  service_required: z
    .string()
    .trim()
    .min(2, "Please select a service."),
  invitation_category: z.string().trim().max(120).optional().nullable(),
  event_date: z.string().trim().max(40).optional().nullable(),
  budget_range: z.string().trim().max(80).optional().nullable(),
  project_description: z
    .string()
    .trim()
    .min(10, "Please tell us a bit more about your project (at least 10 characters).")
    .max(3000, "Project description is too long."),
  reference_image_url: z.string().trim().max(1000).optional().nullable(),
  // Honeypot field for spam protection (must stay empty)
  company_website: z.string().max(0, "Spam detected.").optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(enquiryStatuses),
  admin_notes: z.string().max(2000).optional().nullable(),
});

export const serviceSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(2000),
  features: z.array(z.string().trim().min(1)).min(1),
  icon_name: z.string().trim().min(1).max(40).default("Sparkles"),
  href: z.string().trim().min(1).max(200).default("/services"),
  image_url: z.string().trim().max(500).default(""),
  sort_order: z.number().int().min(0).max(999).default(0),
  is_active: z.boolean().default(true),
});

export const categorySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(120),
  short_description: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10).max(2000),
  subcategories: z.array(z.string().trim().min(1)).min(1),
  image_url: z.string().trim().max(500).default(""),
  accent_color: z.string().trim().max(30).default("#B9684B"),
  sort_order: z.number().int().min(0).max(999).default(0),
  is_featured: z.boolean().default(true),
});

export const portfolioSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(140),
  type: z.enum(["invitation", "website", "branding"]),
  category_slug: z.string().trim().min(2).max(80),
  category_label: z.string().trim().min(2).max(120),
  subcategory: z.string().trim().min(2).max(120),
  short_description: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10).max(2500),
  image_url: z.string().trim().max(500).default(""),
  demo_url: z.string().trim().max(500).optional().nullable(),
  is_sample: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  tags: z.array(z.string().trim().min(1)).default([]),
  palette: z.array(z.string().trim().min(4)).default(["#F7F3ED", "#B9684B", "#242424"]),
  sort_order: z.number().int().min(0).max(999).default(0),
});

export const testimonialSchema = z.object({
  client_name: z.string().trim().min(2).max(120),
  client_role: z.string().trim().min(2).max(120),
  project_type: z.string().trim().min(2).max(120),
  quote: z.string().trim().min(10).max(1200),
  rating: z.number().int().min(1).max(5).default(5),
  is_verified: z.boolean().default(true),
  is_published: z.boolean().default(true),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  company_website: z.string().max(0).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email."),
  password: z.string().min(6, "Password is required."),
});

export const settingsSchema = z.object({
  brand_name: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(2).max(160),
  hero_headline: z.string().trim().min(5).max(200),
  hero_subheadline: z.string().trim().min(10).max(500),
  hero_badge: z.string().trim().max(120),
  about_headline: z.string().trim().min(5).max(200),
  about_body: z.string().trim().min(10).max(2000),
  announcement_banner: z.string().trim().max(240),
  contact_email: z.string().trim().email(),
  whatsapp_number: z.string().trim().min(7).max(25),
  whatsapp_display: z.string().trim().min(7).max(35),
  location: z.string().trim().min(2).max(120),
  working_hours: z.string().trim().max(120),
  instagram_url: z.string().trim().max(300),
  behance_url: z.string().trim().max(300),
  pinterest_url: z.string().trim().max(300),
  linkedin_url: z.string().trim().max(300),
  youtube_url: z.string().trim().max(300),
});
