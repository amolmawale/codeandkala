import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[72vh] flex items-center justify-center px-6 py-24 bg-kala-pattern">
      <div className="max-w-xl w-full text-center bg-white/90 backdrop-blur-sm border border-[#242424]/10 rounded-3xl p-10 md:p-14 shadow-sm">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7F3ED] border border-[#B9684B]/25 text-xs uppercase tracking-[0.2em] text-[#B9684B] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Error 404
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-[#242424] font-medium mb-4">
          Page Not Found
        </h1>
        <p className="text-[#4A4642] leading-relaxed mb-8">
          The page you are looking for may have moved or does not exist. Explore
          our bespoke digital invitations, services, or return to the CODE &amp;
          KALA homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#242424] text-white px-6 py-3 text-sm font-medium hover:bg-[#B9684B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/digital-invitations"
            className="inline-flex items-center gap-2 rounded-full border border-[#242424]/20 bg-white text-[#242424] px-6 py-3 text-sm font-medium hover:border-[#B9684B] hover:text-[#B9684B] transition-colors"
          >
            Explore Digital Invitations
          </Link>
        </div>
      </div>
    </section>
  );
}
