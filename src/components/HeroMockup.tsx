import { Calendar, Globe, Palette, Sparkles } from "lucide-react";

export function HeroMockup() {
  return (
    <div className="relative w-full max-w-[580px] mx-auto select-none">
      {/* Decorative Indian mandala aura behind */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#B9684B]/18 via-[#EFE8DD] to-white/60 blur-2xl -z-10"
      />

      {/* Primary Desktop Agency / Website Mockup */}
      <div className="rounded-3xl bg-white border border-[#242424]/12 shadow-2xl shadow-[#242424]/8 overflow-hidden">
        {/* Browser Chrome */}
        <div className="ck-on-dark bg-[#242424] px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B9684B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F7F3ED]/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F7F3ED]/25" />
          </div>
          <div className="px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-[10px] tracking-wider text-[#F7F3ED]/80 flex items-center gap-1.5 min-w-0">
            <Globe className="w-3 h-3 text-[#B9684B] shrink-0" />
            <span className="truncate">codeandkala.studio/showcase</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#B9684B] font-semibold shrink-0">
            Live
          </span>
        </div>

        {/* Website Canvas */}
        <div className="p-5 sm:p-7 bg-[#F7F3ED] bg-kala-pattern relative">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-4 items-center">
            <div className="sm:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B9684B] font-semibold">
                <Sparkles className="w-3 h-3" />
                Digital Craft
              </span>
              <p className="font-serif text-2xl sm:text-3xl leading-tight text-[#242424]">
                Bespoke Web &amp; Celebration Experiences
              </p>
              <p className="text-xs text-[#4A4642] leading-relaxed">
                Editorial layouts, fluid mobile responsiveness, and refined
                Indian-modern visual storytelling.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="h-6 px-3 rounded-full bg-[#242424] text-white text-[10px] inline-flex items-center">
                  Websites
                </span>
                <span className="h-6 px-3 rounded-full bg-[#B9684B]/15 text-[#B9684B] text-[10px] font-medium inline-flex items-center">
                  Invitations
                </span>
                <span className="h-6 px-3 rounded-full bg-white border border-[#242424]/10 text-[#242424] text-[10px] inline-flex items-center">
                  Branding
                </span>
              </div>
            </div>

            {/* Arch visual card */}
            <div className="sm:col-span-5">
              <div className="rounded-t-full rounded-b-2xl bg-white border border-[#B9684B]/35 p-4 text-center shadow-sm max-w-[220px] sm:max-w-none mx-auto">
                <div className="w-9 h-9 mx-auto rounded-full bg-[#F7F3ED] border border-[#B9684B]/30 flex items-center justify-center text-[#B9684B] font-serif text-sm mb-2">
                  ✦
                </div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#B9684B]">
                  Brand Suite
                </p>
                <p className="font-serif text-lg text-[#242424] mt-0.5">
                  कला &amp; Code
                </p>
                <div className="mt-3 flex justify-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#F7F3ED] border border-[#242424]/15" />
                  <span className="w-4 h-4 rounded-full bg-[#B9684B]" />
                  <span className="w-4 h-4 rounded-full bg-[#242424]" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom mini feature strip inside browser */}
          <div className="mt-5 grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2.5">
            {[
              { label: "Responsive", sub: "Mobile-First UI" },
              { label: "Interactive", sub: "RSVP & Maps" },
              { label: "Custom Art", sub: "Tailored Identity" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/90 border border-[#242424]/8 px-3 py-2.5"
              >
                <div className="text-[11px] font-semibold text-[#242424]">
                  {item.label}
                </div>
                <div className="text-[10px] text-[#4A4642]">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Mobile Digital Invitation Preview */}
      <a
        href="https://weddinginvitationdemo1.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="group block sm:absolute sm:-bottom-8 sm:-right-5 mt-4 sm:mt-0 w-full sm:w-56 rounded-[26px] bg-[#242424] p-2 shadow-2xl border border-[#B9684B]/40 hover:-translate-y-1 transition-transform animate-float-slow"
      >
        <div className="rounded-[20px] bg-[#F7F3ED] p-4 text-center space-y-2.5">
          <div className="w-10 h-1 mx-auto rounded-full bg-[#242424]/20" />
          <div className="rounded-t-full rounded-b-xl bg-white border border-[#B9684B]/35 px-3 py-4">
            <p className="text-[8px] uppercase tracking-[0.25em] text-[#B9684B]">
              Sample Wedding Invite
            </p>
            <p className="font-serif text-xl text-[#242424] mt-1">
              Aarav &amp; Meera
            </p>
            <p className="text-[10px] text-[#4A4642] mt-0.5 flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3 text-[#B9684B]" />
              Udaipur · Dec 18–20
            </p>
          </div>
          <div className="rounded-full bg-[#B9684B] text-white text-[10px] font-semibold py-2 tracking-wide group-hover:bg-[#9B5238] transition-colors">
            Open Live Sample Demo →
          </div>
        </div>
      </a>

      {/* Floating Palette Craft Pill */}
      <div className="hidden md:flex items-center gap-2.5 absolute -top-4 -left-4 rounded-2xl bg-white border border-[#242424]/10 px-4 py-2.5 shadow-lg">
        <div className="w-8 h-8 rounded-full bg-[#F3E5DE] text-[#B9684B] flex items-center justify-center">
          <Palette className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#242424]">
            Digital Invitations
          </div>
          <div className="text-[10px] text-[#4A4642]">
            5 Categories · Interactive Demos
          </div>
        </div>
      </div>
    </div>
  );
}
