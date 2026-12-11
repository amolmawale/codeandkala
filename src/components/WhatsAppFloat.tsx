import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function WhatsAppFloat({ settings }: { settings: SiteSettings }) {
  const cleanNum = settings.whatsapp_number.replace(/\D/g, "");
  if (!cleanNum) return null;

  const href = `https://wa.me/${cleanNum}?text=${encodeURIComponent(
    "Hi CODE & KALA! I'm interested in creating a digital invitation or website."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CODE & KALA on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#242424] text-white pl-4 pr-5 py-3 shadow-lg border border-[#B9684B]/40 hover:bg-[#B9684B] transition-all hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 text-[#F7F3ED]" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
