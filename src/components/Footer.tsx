import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { BrandWordmark } from "./BrandWordmark";
import { NewsletterForm } from "./NewsletterForm";

export function Footer({ settings }: { settings: SiteSettings }) {
  const whatsappUrl = `https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello Code & कला! I would love to discuss a digital invitation or website project."
  )}`;

  const socials = [
    { label: "Instagram", href: settings.instagram_url },
    { label: "Behance", href: settings.behance_url },
    { label: "Pinterest", href: settings.pinterest_url },
    { label: "YouTube", href: settings.youtube_url },
  ].filter((s) => Boolean(s.href && s.href.trim()));

  return (
    <footer className="bg-[#242424] text-[#F7F3ED] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="rounded-xl bg-white/95 p-1.5 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt={`${settings.brand_name} logo`}
                  width={320}
                  height={196}
                  className="ck-logo-light h-9 w-auto object-contain"
                />
              </div>
              <div>
                <BrandWordmark
                  name={settings.brand_name}
                  className="text-[1.55rem] sm:text-[1.85rem] text-white"
                />
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#B9684B] mt-1">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F7F3ED]/75 leading-relaxed max-w-sm">
              A creative digital agency blending artistic craft with clean web
              engineering—specialising in personalised digital invitations,
              modern websites, and distinctive brand identities.
            </p>
            <div className="space-y-2 text-sm text-[#F7F3ED]/80">
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-2.5 hover:text-[#B9684B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B9684B]" />
                {settings.contact_email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#B9684B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B9684B]" />
                WhatsApp: {settings.whatsapp_display}
              </a>
              <div className="flex items-center gap-2.5 text-[#F7F3ED]/65">
                <MapPin className="w-4 h-4 text-[#B9684B]" />
                {settings.location}
              </div>
            </div>
          </div>

          {/* Digital Invitations Links */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
              Digital Invitations
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F3ED]/75">
              <li>
                <Link
                  href="/digital-invitations/wedding"
                  className="hover:text-white transition-colors"
                >
                  Wedding Invitations
                </Link>
              </li>
              <li>
                <Link
                  href="/digital-invitations/birthday"
                  className="hover:text-white transition-colors"
                >
                  Birthday Invitations
                </Link>
              </li>
              <li>
                <Link
                  href="/digital-invitations/engagement"
                  className="hover:text-white transition-colors"
                >
                  Engagement Invitations
                </Link>
              </li>
              <li>
                <Link
                  href="/digital-invitations/anniversary"
                  className="hover:text-white transition-colors"
                >
                  Anniversary Invitations
                </Link>
              </li>
              <li>
                <Link
                  href="/digital-invitations/special-occasions"
                  className="hover:text-white transition-colors"
                >
                  Other Special Occasions
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
              Agency
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F3ED]/75">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-white transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Portfolio &amp; Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Start Your Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
              Stay Inspired
            </h2>
            <p className="text-sm text-[#F7F3ED]/70">
              Receive seasonal invitation releases and creative studio notes.
            </p>
            <NewsletterForm />
            {socials.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-3 py-1.5 rounded-full border border-white/15 text-[#F7F3ED]/80 hover:border-[#B9684B] hover:text-white transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3ED]/55">
          <p>
            © {new Date().getFullYear()} {settings.brand_name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/admin/login"
              rel="nofollow"
              className="hover:text-[#B9684B] transition-colors"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
