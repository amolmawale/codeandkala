import fs from "fs";
import path from "path";
import { cache } from "react";
import { createClient, type Client, type InValue } from "@libsql/client";
import { getAppEnv } from "./env";
import { hashPassword } from "./password";
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_PORTFOLIO_ITEMS,
  INITIAL_SERVICES,
  UNDEPLOYED_SAMPLE_SLUGS,
} from "./seed-data";
import type {
  AdminUser,
  EnquiryItem,
  EnquiryStatus,
  InvitationCategory,
  NewsletterSubscriber,
  PortfolioItem,
  PortfolioType,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from "./types";

declare global {
  // eslint-disable-next-line no-var
  var __codeAndKalaDbPromise: Promise<Client> | undefined;
}

function isRemoteUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.startsWith("libsql://") || trimmed.startsWith("https://");
}

function resolveConnectionConfig(): { url: string; authToken?: string } {
  const envUrl = process.env.DATABASE_URL?.trim();
  if (isRemoteUrl(envUrl)) {
    const authToken = process.env.DATABASE_AUTH_TOKEN?.trim() || undefined;
    return authToken ? { url: envUrl!, authToken } : { url: envUrl! };
  }

  const configured = process.env.DATABASE_PATH || "./data/codeandkala.db";
  const absolutePath = path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  return { url: `file:${absolutePath.replace(/\\/g, "/")}` };
}

async function initSchema(db: Client, remote: boolean) {
  const statements = [
    ...(remote ? [] : ["PRAGMA journal_mode = WAL"]),
    "PRAGMA foreign_keys = ON",
    `CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'owner',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      features_json TEXT NOT NULL DEFAULT '[]',
      icon_name TEXT NOT NULL DEFAULT 'Sparkles',
      href TEXT NOT NULL DEFAULT '/services',
      image_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS invitation_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      subcategories_json TEXT NOT NULL DEFAULT '[]',
      image_url TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT '#B9684B',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS portfolio_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'invitation',
      category_slug TEXT NOT NULL,
      category_label TEXT NOT NULL,
      subcategory TEXT NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL DEFAULT '',
      demo_url TEXT,
      is_sample INTEGER NOT NULL DEFAULT 1,
      is_featured INTEGER NOT NULL DEFAULT 0,
      tags_json TEXT NOT NULL DEFAULT '[]',
      palette_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      service_required TEXT NOT NULL,
      invitation_category TEXT,
      event_date TEXT,
      budget_range TEXT,
      project_description TEXT NOT NULL,
      reference_image_url TEXT,
      status TEXT NOT NULL DEFAULT 'New',
      admin_notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      client_role TEXT NOT NULL,
      project_type TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      is_verified INTEGER NOT NULL DEFAULT 1,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_portfolio_type ON portfolio_items(type)`,
    `CREATE INDEX IF NOT EXISTS idx_portfolio_category ON portfolio_items(category_slug)`,
    `CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status)`,
  ];

  await db.batch(statements, "write");
}

const SCHEMA_VERSION = "2026-12-22.2";

async function readSchemaVersion(db: Client): Promise<string | null> {
  try {
    const res = await db.execute(
      "SELECT value FROM app_meta WHERE key = 'schema_version'"
    );
    const value = res.rows[0]?.value;
    return value == null ? null : String(value);
  } catch {
    return null;
  }
}

async function prepareDatabase(db: Client, remote: boolean) {
  if ((await readSchemaVersion(db)) === SCHEMA_VERSION) return;
  await initSchema(db, remote);
  await seedDatabaseIfEmpty(db);
  await db.execute({
    sql: `INSERT INTO app_meta (key, value) VALUES ('schema_version', ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    args: [SCHEMA_VERSION],
  });
}

async function insertSeedPortfolioItem(
  db: Client,
  item: (typeof INITIAL_PORTFOLIO_ITEMS)[number]
) {
  await db.execute({
    sql: `INSERT INTO portfolio_items (slug, title, type, category_slug, category_label, subcategory, short_description, description, image_url, demo_url, is_sample, is_featured, tags_json, palette_json, sort_order)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      item.slug,
      item.title,
      item.type,
      item.category_slug,
      item.category_label,
      item.subcategory,
      item.short_description,
      item.description,
      item.image_url,
      item.demo_url,
      item.is_sample ? 1 : 0,
      item.is_featured ? 1 : 0,
      JSON.stringify(item.tags),
      JSON.stringify(item.palette),
      item.sort_order,
    ],
  });
}

async function removeUndeployedSamplePortfolio(db: Client) {
  const placeholders = UNDEPLOYED_SAMPLE_SLUGS.map(() => "?").join(", ");
  await db.execute({
    sql: `DELETE FROM portfolio_items
          WHERE slug IN (${placeholders})
             OR demo_url LIKE '/demo/%'`,
    args: [...UNDEPLOYED_SAMPLE_SLUGS],
  });

  for (const item of INITIAL_PORTFOLIO_ITEMS) {
    const existing = await getCount(
      db,
      "SELECT COUNT(*) as count FROM portfolio_items WHERE slug = ?",
      [item.slug]
    );
    if (existing === 0) {
      await insertSeedPortfolioItem(db, item);
    } else {
      await db.execute({
        sql: `UPDATE portfolio_items
              SET sort_order = ?, updated_at = datetime('now')
              WHERE slug = ? AND sort_order != ?`,
        args: [item.sort_order, item.slug, item.sort_order],
      });
    }
  }
}

async function getCount(db: Client, sql: string, args: InValue[] = []): Promise<number> {
  const res = await db.execute({ sql, args });
  const first = res.rows[0] as Record<string, unknown> | undefined;
  return Number(first?.count ?? first?.c ?? 0);
}

export async function seedDatabaseIfEmpty(db: Client) {
  const adminCount = await getCount(
    db,
    "SELECT COUNT(*) as count FROM admin_users"
  );

  if (adminCount === 0) {
    const email = (
      process.env.ADMIN_EMAIL || "admin@codeandkala.com"
    ).toLowerCase();
    const password = process.env.ADMIN_PASSWORD || "CodeAndKala@2026";
    const name = process.env.ADMIN_NAME || "Code & कला Admin";

    await db.execute({
      sql: `INSERT INTO admin_users (email, name, role, password_hash) VALUES (?, ?, 'owner', ?)`,
      args: [email, name, hashPassword(password)],
    });
  }

  const serviceCount = await getCount(
    db,
    "SELECT COUNT(*) as count FROM services"
  );

  if (serviceCount === 0) {
    for (const s of INITIAL_SERVICES) {
      await db.execute({
        sql: `INSERT INTO services (slug, title, tagline, description, features_json, icon_name, href, image_url, sort_order, is_active)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          s.slug,
          s.title,
          s.tagline,
          s.description,
          JSON.stringify(s.features),
          s.icon_name,
          s.href,
          s.image_url,
          s.sort_order,
          s.is_active ? 1 : 0,
        ],
      });
    }
  }

  for (const c of INITIAL_CATEGORIES) {
    const existing = await getCount(
      db,
      "SELECT COUNT(*) as count FROM invitation_categories WHERE slug = ?",
      [c.slug]
    );
    if (existing === 0) {
      await db.execute({
        sql: `INSERT INTO invitation_categories (slug, name, short_description, description, subcategories_json, image_url, accent_color, sort_order, is_featured)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          c.slug,
          c.name,
          c.short_description,
          c.description,
          JSON.stringify(c.subcategories),
          c.image_url,
          c.accent_color,
          c.sort_order,
          c.is_featured ? 1 : 0,
        ],
      });
    }
  }

  const portfolioCount = await getCount(
    db,
    "SELECT COUNT(*) as count FROM portfolio_items"
  );

  if (portfolioCount === 0) {
    for (const item of INITIAL_PORTFOLIO_ITEMS) {
      await insertSeedPortfolioItem(db, item);
    }
  }

  await removeUndeployedSamplePortfolio(db);

  const settingsCount = await getCount(
    db,
    "SELECT COUNT(*) as count FROM site_settings"
  );

  if (settingsCount === 0) {
    for (const [k, v] of Object.entries(DEFAULT_SITE_SETTINGS)) {
      await db.execute({
        sql: `INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)`,
        args: [k, String(v)],
      });
    }
  }

  await syncPublicSocialLinks(db);
}

// Replace the old placeholder social URLs. Any other saved value is kept.
async function syncPublicSocialLinks(db: Client) {
  const replacements: Array<[keyof SiteSettings, string[], string]> = [
    [
      "behance_url",
      ["https://behance.net/codeandkala", "https://www.behance.net/codeandkala/"],
      DEFAULT_SITE_SETTINGS.behance_url,
    ],
    [
      "pinterest_url",
      [
        "https://pinterest.com/codeandkala",
        "https://www.pinterest.com/codeandkala",
        "https://pin.it/6kbAdTmtE",
      ],
      DEFAULT_SITE_SETTINGS.pinterest_url,
    ],
    [
      "linkedin_url",
      [
        "https://linkedin.com/company/codeandkala",
        "https://www.linkedin.com/company/codeandkala",
      ],
      "",
    ],
  ];

  for (const [key, previous, next] of replacements) {
    const res = await db.execute({
      sql: "SELECT value FROM site_settings WHERE key = ?",
      args: [key],
    });
    const current = String(res.rows[0]?.value ?? "").trim();
    if (current === next || !previous.includes(current)) continue;
    await db.execute({
      sql: `INSERT INTO site_settings (key, value, updated_at)
            VALUES (?, ?, datetime('now'))
            ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
      args: [key, next],
    });
  }
}

export async function getDb(): Promise<Client> {
  if (!global.__codeAndKalaDbPromise) {
    global.__codeAndKalaDbPromise = (async () => {
      const config = resolveConnectionConfig();
      const target = isRemoteUrl(config.url)
        ? new URL(config.url.replace(/^libsql:/, "https:")).host
        : "local file";
      console.info(
        `[Code & कला] APP_ENV=${getAppEnv()} · database: ${target}`
      );
      const db = createClient(config);
      await prepareDatabase(db, isRemoteUrl(config.url));
      return db;
    })();
  }
  return global.__codeAndKalaDbPromise;
}

function safeJsonArray(raw: unknown): string[] {
  if (typeof raw !== "string") return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

// ---- Admin Auth ----

export async function findAdminByEmail(
  email: string
): Promise<(AdminUser & { password_hash: string }) | null> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT id, email, name, role, password_hash, created_at FROM admin_users WHERE lower(email) = lower(?)`,
    args: [email.trim()],
  });
  const row = res.rows[0] as Record<string, unknown> | undefined;
  if (!row) return null;
  return {
    id: Number(row.id),
    email: String(row.email),
    name: String(row.name),
    role: String(row.role) as AdminUser["role"],
    password_hash: String(row.password_hash),
    created_at: String(row.created_at),
  };
}

// ---- Site Settings ----

async function loadSiteSettings(): Promise<SiteSettings> {
  const db = await getDb();
  const res = await db.execute(`SELECT key, value FROM site_settings`);

  const merged: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
  for (const row of res.rows as unknown as Array<{ key: string; value: string }>) {
    merged[String(row.key)] = String(row.value);
  }
  return merged as unknown as SiteSettings;
}

export const getSiteSettings = cache(loadSiteSettings);

export async function updateSiteSettings(
  settings: Partial<SiteSettings>
): Promise<SiteSettings> {
  const db = await getDb();
  for (const [key, value] of Object.entries(settings)) {
    if (value !== undefined) {
      await db.execute({
        sql: `INSERT INTO site_settings (key, value, updated_at)
              VALUES (?, ?, datetime('now'))
              ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
        args: [key, String(value)],
      });
    }
  }
  return loadSiteSettings();
}

// ---- Services ----

function mapService(row: Record<string, unknown>): ServiceItem {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    tagline: String(row.tagline),
    description: String(row.description),
    features: safeJsonArray(row.features_json),
    icon_name: String(row.icon_name),
    href: String(row.href),
    image_url: String(row.image_url || ""),
    sort_order: Number(row.sort_order),
    is_active: Boolean(row.is_active),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getServices(includeInactive = false): Promise<ServiceItem[]> {
  const db = await getDb();
  const sql = includeInactive
    ? `SELECT * FROM services ORDER BY sort_order ASC, id ASC`
    : `SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, id ASC`;
  const res = await db.execute(sql);
  return (res.rows as unknown as Record<string, unknown>[]).map(mapService);
}

export async function createService(data: {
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
}): Promise<ServiceItem> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO services (slug, title, tagline, description, features_json, icon_name, href, image_url, sort_order, is_active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      data.slug,
      data.title,
      data.tagline,
      data.description,
      JSON.stringify(data.features),
      data.icon_name,
      data.href,
      data.image_url,
      data.sort_order,
      data.is_active ? 1 : 0,
    ],
  });
  const res = await db.execute({
    sql: `SELECT * FROM services WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return mapService(res.rows[0] as unknown as Record<string, unknown>);
}

export async function updateService(
  id: number,
  data: Partial<{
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
  }>
): Promise<ServiceItem | null> {
  const db = await getDb();
  const existingRes = await db.execute({
    sql: `SELECT * FROM services WHERE id = ?`,
    args: [id],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapService(existing);
  await db.execute({
    sql: `UPDATE services
          SET slug = ?, title = ?, tagline = ?, description = ?, features_json = ?,
              icon_name = ?, href = ?, image_url = ?, sort_order = ?, is_active = ?,
              updated_at = datetime('now')
          WHERE id = ?`,
    args: [
      data.slug ?? current.slug,
      data.title ?? current.title,
      data.tagline ?? current.tagline,
      data.description ?? current.description,
      JSON.stringify(data.features ?? current.features),
      data.icon_name ?? current.icon_name,
      data.href ?? current.href,
      data.image_url ?? current.image_url,
      data.sort_order ?? current.sort_order,
      (data.is_active ?? current.is_active) ? 1 : 0,
      id,
    ],
  });
  const updatedRes = await db.execute({
    sql: `SELECT * FROM services WHERE id = ?`,
    args: [id],
  });
  return mapService(updatedRes.rows[0] as unknown as Record<string, unknown>);
}

export async function deleteService(id: number): Promise<boolean> {
  const db = await getDb();
  const result = await db.execute({
    sql: `DELETE FROM services WHERE id = ?`,
    args: [id],
  });
  return Number(result.rowsAffected) > 0;
}

// ---- Invitation Categories ----

function mapCategory(row: Record<string, unknown>): InvitationCategory {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    short_description: String(row.short_description),
    description: String(row.description),
    subcategories: safeJsonArray(row.subcategories_json),
    image_url: String(row.image_url || ""),
    accent_color: String(row.accent_color || "#B9684B"),
    sort_order: Number(row.sort_order),
    is_featured: Boolean(row.is_featured),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getInvitationCategories(): Promise<InvitationCategory[]> {
  const db = await getDb();
  const res = await db.execute(
    `SELECT * FROM invitation_categories ORDER BY sort_order ASC, id ASC`
  );
  return (res.rows as unknown as Record<string, unknown>[]).map(mapCategory);
}

export async function getInvitationCategoryBySlug(
  slug: string
): Promise<InvitationCategory | null> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT * FROM invitation_categories WHERE slug = ?`,
    args: [slug],
  });
  const row = res.rows[0] as unknown as Record<string, unknown> | undefined;
  return row ? mapCategory(row) : null;
}

export async function createInvitationCategory(data: {
  slug: string;
  name: string;
  short_description: string;
  description: string;
  subcategories: string[];
  image_url: string;
  accent_color: string;
  sort_order: number;
  is_featured: boolean;
}): Promise<InvitationCategory> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO invitation_categories (slug, name, short_description, description, subcategories_json, image_url, accent_color, sort_order, is_featured)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      data.slug,
      data.name,
      data.short_description,
      data.description,
      JSON.stringify(data.subcategories),
      data.image_url,
      data.accent_color,
      data.sort_order,
      data.is_featured ? 1 : 0,
    ],
  });
  const res = await db.execute({
    sql: `SELECT * FROM invitation_categories WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return mapCategory(res.rows[0] as unknown as Record<string, unknown>);
}

export async function updateInvitationCategory(
  id: number,
  data: Partial<{
    slug: string;
    name: string;
    short_description: string;
    description: string;
    subcategories: string[];
    image_url: string;
    accent_color: string;
    sort_order: number;
    is_featured: boolean;
  }>
): Promise<InvitationCategory | null> {
  const db = await getDb();
  const existingRes = await db.execute({
    sql: `SELECT * FROM invitation_categories WHERE id = ?`,
    args: [id],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapCategory(existing);

  await db.execute({
    sql: `UPDATE invitation_categories
          SET slug = ?, name = ?, short_description = ?, description = ?, subcategories_json = ?,
              image_url = ?, accent_color = ?, sort_order = ?, is_featured = ?, updated_at = datetime('now')
          WHERE id = ?`,
    args: [
      data.slug ?? current.slug,
      data.name ?? current.name,
      data.short_description ?? current.short_description,
      data.description ?? current.description,
      JSON.stringify(data.subcategories ?? current.subcategories),
      data.image_url ?? current.image_url,
      data.accent_color ?? current.accent_color,
      data.sort_order ?? current.sort_order,
      (data.is_featured ?? current.is_featured) ? 1 : 0,
      id,
    ],
  });
  const updatedRes = await db.execute({
    sql: `SELECT * FROM invitation_categories WHERE id = ?`,
    args: [id],
  });
  return mapCategory(updatedRes.rows[0] as unknown as Record<string, unknown>);
}

export async function deleteInvitationCategory(id: number): Promise<boolean> {
  const db = await getDb();
  const result = await db.execute({
    sql: `DELETE FROM invitation_categories WHERE id = ?`,
    args: [id],
  });
  return Number(result.rowsAffected) > 0;
}

// ---- Portfolio & Invitation Designs ----

function mapPortfolio(row: Record<string, unknown>): PortfolioItem {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    type: String(row.type) as PortfolioType,
    category_slug: String(row.category_slug),
    category_label: String(row.category_label),
    subcategory: String(row.subcategory),
    short_description: String(row.short_description),
    description: String(row.description),
    image_url: String(row.image_url || ""),
    demo_url: row.demo_url ? String(row.demo_url) : null,
    is_sample: Boolean(row.is_sample),
    is_featured: Boolean(row.is_featured),
    tags: safeJsonArray(row.tags_json),
    palette: safeJsonArray(row.palette_json),
    sort_order: Number(row.sort_order),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getPortfolioItems(filters?: {
  type?: PortfolioType;
  category_slug?: string;
  featured?: boolean;
  search?: string;
}): Promise<PortfolioItem[]> {
  const db = await getDb();
  const conditions: string[] = [];
  const args: InValue[] = [];

  if (filters?.type) {
    conditions.push("type = ?");
    args.push(filters.type);
  }
  if (filters?.category_slug) {
    conditions.push("category_slug = ?");
    args.push(filters.category_slug);
  }
  if (filters?.featured) {
    conditions.push("is_featured = 1");
  }
  if (filters?.search && filters.search.trim()) {
    const q = `%${filters.search.trim().toLowerCase()}%`;
    conditions.push(
      "(lower(title) LIKE ? OR lower(subcategory) LIKE ? OR lower(short_description) LIKE ? OR lower(tags_json) LIKE ?)"
    );
    args.push(q, q, q, q);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const res = await db.execute({
    sql: `SELECT * FROM portfolio_items ${where} ORDER BY sort_order ASC, id DESC`,
    args,
  });
  return (res.rows as unknown as Record<string, unknown>[]).map(mapPortfolio);
}

export async function getPortfolioItemBySlug(
  slug: string
): Promise<PortfolioItem | null> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT * FROM portfolio_items WHERE slug = ?`,
    args: [slug],
  });
  const row = res.rows[0] as unknown as Record<string, unknown> | undefined;
  return row ? mapPortfolio(row) : null;
}

export async function createPortfolioItem(data: {
  slug: string;
  title: string;
  type: PortfolioType;
  category_slug: string;
  category_label: string;
  subcategory: string;
  short_description: string;
  description: string;
  image_url: string;
  demo_url?: string | null;
  is_sample: boolean;
  is_featured: boolean;
  tags: string[];
  palette: string[];
  sort_order: number;
}): Promise<PortfolioItem> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO portfolio_items (slug, title, type, category_slug, category_label, subcategory, short_description, description, image_url, demo_url, is_sample, is_featured, tags_json, palette_json, sort_order)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      data.slug,
      data.title,
      data.type,
      data.category_slug,
      data.category_label,
      data.subcategory,
      data.short_description,
      data.description,
      data.image_url,
      data.demo_url || null,
      data.is_sample ? 1 : 0,
      data.is_featured ? 1 : 0,
      JSON.stringify(data.tags),
      JSON.stringify(data.palette),
      data.sort_order,
    ],
  });
  const res = await db.execute({
    sql: `SELECT * FROM portfolio_items WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return mapPortfolio(res.rows[0] as unknown as Record<string, unknown>);
}

export async function updatePortfolioItem(
  id: number,
  data: Partial<{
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
  }>
): Promise<PortfolioItem | null> {
  const db = await getDb();
  const existingRes = await db.execute({
    sql: `SELECT * FROM portfolio_items WHERE id = ?`,
    args: [id],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapPortfolio(existing);

  await db.execute({
    sql: `UPDATE portfolio_items
          SET slug = ?, title = ?, type = ?, category_slug = ?, category_label = ?, subcategory = ?,
              short_description = ?, description = ?, image_url = ?, demo_url = ?, is_sample = ?,
              is_featured = ?, tags_json = ?, palette_json = ?, sort_order = ?, updated_at = datetime('now')
          WHERE id = ?`,
    args: [
      data.slug ?? current.slug,
      data.title ?? current.title,
      data.type ?? current.type,
      data.category_slug ?? current.category_slug,
      data.category_label ?? current.category_label,
      data.subcategory ?? current.subcategory,
      data.short_description ?? current.short_description,
      data.description ?? current.description,
      data.image_url ?? current.image_url,
      data.demo_url !== undefined ? data.demo_url : current.demo_url,
      (data.is_sample ?? current.is_sample) ? 1 : 0,
      (data.is_featured ?? current.is_featured) ? 1 : 0,
      JSON.stringify(data.tags ?? current.tags),
      JSON.stringify(data.palette ?? current.palette),
      data.sort_order ?? current.sort_order,
      id,
    ],
  });
  const updatedRes = await db.execute({
    sql: `SELECT * FROM portfolio_items WHERE id = ?`,
    args: [id],
  });
  return mapPortfolio(updatedRes.rows[0] as unknown as Record<string, unknown>);
}

export async function deletePortfolioItem(id: number): Promise<boolean> {
  const db = await getDb();
  const result = await db.execute({
    sql: `DELETE FROM portfolio_items WHERE id = ?`,
    args: [id],
  });
  return Number(result.rowsAffected) > 0;
}

// ---- Enquiries ----

function mapEnquiry(row: Record<string, unknown>): EnquiryItem {
  return {
    id: Number(row.id),
    full_name: String(row.full_name),
    email: String(row.email),
    whatsapp: String(row.whatsapp),
    service_required: String(row.service_required),
    invitation_category: row.invitation_category
      ? String(row.invitation_category)
      : null,
    event_date: row.event_date ? String(row.event_date) : null,
    budget_range: row.budget_range ? String(row.budget_range) : null,
    project_description: String(row.project_description),
    reference_image_url: row.reference_image_url
      ? String(row.reference_image_url)
      : null,
    status: String(row.status) as EnquiryStatus,
    admin_notes: row.admin_notes ? String(row.admin_notes) : null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getEnquiries(status?: string): Promise<EnquiryItem[]> {
  const db = await getDb();
  const res =
    status && status !== "All"
      ? await db.execute({
          sql: `SELECT * FROM enquiries WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`,
          args: [status],
        })
      : await db.execute(
          `SELECT * FROM enquiries ORDER BY datetime(created_at) DESC, id DESC`
        );
  return (res.rows as unknown as Record<string, unknown>[]).map(mapEnquiry);
}

export async function createEnquiry(data: {
  full_name: string;
  email: string;
  whatsapp: string;
  service_required: string;
  invitation_category?: string | null;
  event_date?: string | null;
  budget_range?: string | null;
  project_description: string;
  reference_image_url?: string | null;
}): Promise<EnquiryItem> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO enquiries (full_name, email, whatsapp, service_required, invitation_category, event_date, budget_range, project_description, reference_image_url, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')`,
    args: [
      data.full_name,
      data.email,
      data.whatsapp,
      data.service_required,
      data.invitation_category || null,
      data.event_date || null,
      data.budget_range || null,
      data.project_description,
      data.reference_image_url || null,
    ],
  });
  const res = await db.execute({
    sql: `SELECT * FROM enquiries WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return mapEnquiry(res.rows[0] as unknown as Record<string, unknown>);
}

export async function updateEnquiry(
  id: number,
  data: { status: EnquiryStatus; admin_notes?: string | null }
): Promise<EnquiryItem | null> {
  const db = await getDb();
  const existingRes = await db.execute({
    sql: `SELECT * FROM enquiries WHERE id = ?`,
    args: [id],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!existing) return null;

  await db.execute({
    sql: `UPDATE enquiries SET status = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?`,
    args: [
      data.status,
      data.admin_notes !== undefined
        ? data.admin_notes
        : existing.admin_notes
          ? String(existing.admin_notes)
          : null,
      id,
    ],
  });
  const updatedRes = await db.execute({
    sql: `SELECT * FROM enquiries WHERE id = ?`,
    args: [id],
  });
  return mapEnquiry(updatedRes.rows[0] as unknown as Record<string, unknown>);
}

export async function deleteEnquiry(id: number): Promise<boolean> {
  const db = await getDb();
  const result = await db.execute({
    sql: `DELETE FROM enquiries WHERE id = ?`,
    args: [id],
  });
  return Number(result.rowsAffected) > 0;
}

// ---- Testimonials ----

function mapTestimonial(row: Record<string, unknown>): TestimonialItem {
  return {
    id: Number(row.id),
    client_name: String(row.client_name),
    client_role: String(row.client_role),
    project_type: String(row.project_type),
    quote: String(row.quote),
    rating: Number(row.rating),
    is_verified: Boolean(row.is_verified),
    is_published: Boolean(row.is_published),
    created_at: String(row.created_at),
  };
}

export async function getTestimonials(
  publishedOnly = true
): Promise<TestimonialItem[]> {
  const db = await getDb();
  const sql = publishedOnly
    ? `SELECT * FROM testimonials WHERE is_published = 1 AND is_verified = 1 ORDER BY id DESC`
    : `SELECT * FROM testimonials ORDER BY id DESC`;
  const res = await db.execute(sql);
  return (res.rows as unknown as Record<string, unknown>[]).map(mapTestimonial);
}

export async function createTestimonial(data: {
  client_name: string;
  client_role: string;
  project_type: string;
  quote: string;
  rating: number;
  is_verified: boolean;
  is_published: boolean;
}): Promise<TestimonialItem> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO testimonials (client_name, client_role, project_type, quote, rating, is_verified, is_published)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      data.client_name,
      data.client_role,
      data.project_type,
      data.quote,
      data.rating,
      data.is_verified ? 1 : 0,
      data.is_published ? 1 : 0,
    ],
  });
  const res = await db.execute({
    sql: `SELECT * FROM testimonials WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return mapTestimonial(res.rows[0] as unknown as Record<string, unknown>);
}

export async function updateTestimonial(
  id: number,
  data: Partial<{
    client_name: string;
    client_role: string;
    project_type: string;
    quote: string;
    rating: number;
    is_verified: boolean;
    is_published: boolean;
  }>
): Promise<TestimonialItem | null> {
  const db = await getDb();
  const existingRes = await db.execute({
    sql: `SELECT * FROM testimonials WHERE id = ?`,
    args: [id],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapTestimonial(existing);
  await db.execute({
    sql: `UPDATE testimonials
          SET client_name = ?, client_role = ?, project_type = ?, quote = ?, rating = ?, is_verified = ?, is_published = ?
          WHERE id = ?`,
    args: [
      data.client_name ?? current.client_name,
      data.client_role ?? current.client_role,
      data.project_type ?? current.project_type,
      data.quote ?? current.quote,
      data.rating ?? current.rating,
      (data.is_verified ?? current.is_verified) ? 1 : 0,
      (data.is_published ?? current.is_published) ? 1 : 0,
      id,
    ],
  });
  const updatedRes = await db.execute({
    sql: `SELECT * FROM testimonials WHERE id = ?`,
    args: [id],
  });
  return mapTestimonial(updatedRes.rows[0] as unknown as Record<string, unknown>);
}

export async function deleteTestimonial(id: number): Promise<boolean> {
  const db = await getDb();
  const result = await db.execute({
    sql: `DELETE FROM testimonials WHERE id = ?`,
    args: [id],
  });
  return Number(result.rowsAffected) > 0;
}

// ---- Newsletter ----

function mapSubscriber(row: Record<string, unknown>): NewsletterSubscriber {
  return {
    id: Number(row.id),
    email: String(row.email),
    created_at: String(row.created_at),
  };
}

export async function addNewsletterSubscriber(email: string): Promise<{
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
}> {
  const db = await getDb();
  const normalized = email.trim().toLowerCase();
  const existingRes = await db.execute({
    sql: `SELECT * FROM newsletter_subscribers WHERE email = ?`,
    args: [normalized],
  });
  const existing = existingRes.rows[0] as unknown as Record<string, unknown> | undefined;
  if (existing) {
    return { subscriber: mapSubscriber(existing), alreadySubscribed: true };
  }
  const result = await db.execute({
    sql: `INSERT INTO newsletter_subscribers (email) VALUES (?)`,
    args: [normalized],
  });
  const res = await db.execute({
    sql: `SELECT * FROM newsletter_subscribers WHERE id = ?`,
    args: [Number(result.lastInsertRowid)],
  });
  return {
    subscriber: mapSubscriber(res.rows[0] as unknown as Record<string, unknown>),
    alreadySubscribed: false,
  };
}

export async function getNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  const db = await getDb();
  const res = await db.execute(
    `SELECT id, email, created_at FROM newsletter_subscribers ORDER BY id DESC`
  );
  return (res.rows as unknown as Record<string, unknown>[]).map(mapSubscriber);
}

export async function getDashboardStats() {
  const db = await getDb();
  const [
    totalEnquiries,
    newEnquiries,
    inProgressEnquiries,
    totalServices,
    totalCategories,
    totalPortfolio,
    totalSubscribers,
  ] = await Promise.all([
    getCount(db, `SELECT COUNT(*) as c FROM enquiries`),
    getCount(db, `SELECT COUNT(*) as c FROM enquiries WHERE status = 'New'`),
    getCount(
      db,
      `SELECT COUNT(*) as c FROM enquiries WHERE status = 'In Progress'`
    ),
    getCount(db, `SELECT COUNT(*) as c FROM services`),
    getCount(db, `SELECT COUNT(*) as c FROM invitation_categories`),
    getCount(db, `SELECT COUNT(*) as c FROM portfolio_items`),
    getCount(db, `SELECT COUNT(*) as c FROM newsletter_subscribers`),
  ]);

  return {
    totalEnquiries,
    newEnquiries,
    inProgressEnquiries,
    totalServices,
    totalCategories,
    totalPortfolio,
    totalSubscribers,
  };
}
