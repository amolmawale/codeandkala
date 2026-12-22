"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Sparkles, X } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { BrandWordmark } from "./BrandWordmark";
import { ThemeToggle } from "./ThemeToggle";

const INVITATION_LINKS = [
  { href: "/digital-invitations", label: "All Digital Invitations" },
  { href: "/digital-invitations/wedding", label: "Wedding Invitations" },
  { href: "/digital-invitations/birthday", label: "Birthday Invitations" },
  { href: "/digital-invitations/engagement", label: "Engagement Invitations" },
  { href: "/digital-invitations/anniversary", label: "Anniversary Invitations" },
  {
    href: "/digital-invitations/special-occasions",
    label: "Other Special Occasions",
  },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#242424]/10 bg-[#F7F3ED]/92 backdrop-blur-md">
      {settings.announcement_banner && (
        <div className="bg-[#242424] text-[#F7F3ED] text-xs py-2 px-4 text-center tracking-wide">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B9684B] shrink-0" />
            <span>{settings.announcement_banner}</span>
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5 sm:gap-3 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt={`${settings.brand_name} logo`}
            width={512}
            height={313}
            className="ck-logo-light h-9 sm:h-11 w-auto object-contain shrink-0 group-hover:scale-[1.03] transition-transform"
          />
          <div className="leading-tight min-w-0">
            <BrandWordmark
              name={settings.brand_name}
              className="text-[1.15rem] sm:text-[1.65rem] text-[#242424]"
            />
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#B9684B] hidden sm:block truncate mt-0.5">
              {settings.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          <Link
            href="/"
            className={`transition-colors ${
              isActive("/")
                ? "text-[#B9684B]"
                : "text-[#242424]/80 hover:text-[#B9684B]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              isActive("/about")
                ? "text-[#B9684B]"
                : "text-[#242424]/80 hover:text-[#B9684B]"
            }`}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className={`transition-colors ${
              isActive("/services")
                ? "text-[#B9684B]"
                : "text-[#242424]/80 hover:text-[#B9684B]"
            }`}
          >
            Services
          </Link>

          {/* Digital Invitations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              href="/digital-invitations"
              className={`inline-flex items-center gap-1 py-2 transition-colors ${
                isActive("/digital-invitations")
                  ? "text-[#B9684B]"
                  : "text-[#242424]/80 hover:text-[#B9684B]"
              }`}
            >
              Digital Invitations
              <ChevronDown className="w-4 h-4" />
            </Link>
            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1 w-64">
                <div className="rounded-2xl bg-white border border-[#242424]/10 shadow-xl p-2 space-y-0.5">
                  {INVITATION_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                        pathname === item.href
                          ? "bg-[#F7F3ED] text-[#B9684B] font-semibold"
                          : "text-[#242424]/85 hover:bg-[#F7F3ED] hover:text-[#B9684B]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`transition-colors ${
              isActive("/portfolio")
                ? "text-[#B9684B]"
                : "text-[#242424]/80 hover:text-[#B9684B]"
            }`}
          >
            Portfolio
          </Link>
          <Link
            href="/contact"
            className={`transition-colors ${
              isActive("/contact")
                ? "text-[#B9684B]"
                : "text-[#242424]/80 hover:text-[#B9684B]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#242424] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#B9684B] transition-colors shadow-sm"
          >
            Start Your Project
          </Link>
        </div>

        {/* Mobile theme toggle & menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#242424]/15 bg-white text-[#242424]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#242424]/10 bg-white px-5 py-6 space-y-4 shadow-lg max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <div className="flex flex-col space-y-2 text-base font-medium">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#242424] hover:text-[#B9684B]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#242424] hover:text-[#B9684B]"
            >
              About Us
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#242424] hover:text-[#B9684B]"
            >
              Services
            </Link>
            <Link
              href="/services/website-development"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 pl-4 text-sm text-[#4A4642] hover:text-[#B9684B]"
            >
              ↳ Website Development
            </Link>
            <div className="pt-1">
              <Link
                href="/digital-invitations"
                onClick={() => setMobileOpen(false)}
                className="py-2 block text-[#B9684B] font-semibold"
              >
                Digital Invitations
              </Link>
              <div className="pl-4 flex flex-col space-y-1.5 mt-1 border-l border-[#B9684B]/30">
                {INVITATION_LINKS.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-1 text-sm text-[#4A4642] hover:text-[#B9684B]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/portfolio"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#242424] hover:text-[#B9684B]"
            >
              Portfolio &amp; Showcase
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-[#242424] hover:text-[#B9684B]"
            >
              Contact Us
            </Link>
          </div>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center rounded-full bg-[#B9684B] text-white py-3 text-sm font-semibold hover:bg-[#9B5238] transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      )}
    </header>
  );
}
