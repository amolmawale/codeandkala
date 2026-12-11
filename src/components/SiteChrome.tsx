"use client";

import { usePathname } from "next/navigation";
import type { AppEnv } from "@/lib/env";
import type { SiteSettings } from "@/lib/types";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function SiteChrome({
  settings,
  appEnv,
  children,
}: {
  settings: SiteSettings;
  appEnv: AppEnv;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStandalone =
    pathname.startsWith("/admin") || pathname.startsWith("/demo");

  const banner =
    appEnv === "development" ? (
      <div className="bg-[#242424] text-[#F7F3ED] text-xs tracking-wide text-center py-1.5 px-4">
        Development environment · local database · not the live website
      </div>
    ) : null;

  if (isStandalone) {
    return (
      <>
        {banner}
        <main className="min-h-screen">{children}</main>
      </>
    );
  }

  return (
    <>
      {banner}
      <Navbar settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <WhatsAppFloat settings={settings} />
    </>
  );
}
