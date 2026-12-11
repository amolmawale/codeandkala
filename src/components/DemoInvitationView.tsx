"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Share2,
  Sparkles,
} from "lucide-react";

export interface DemoConfig {
  slug: string;
  badge: string;
  hostsLine: string;
  headline: string;
  dateLabel: string;
  locationLabel: string;
  storyTitle: string;
  storyText: string;
  accent: string;
  bg: string;
  events: Array<{
    name: string;
    date: string;
    time: string;
    venue: string;
    attire: string;
  }>;
  targetDateIso: string;
  categoryName: string;
}

export function DemoInvitationView({ demo }: { demo: DemoConfig }) {
  const [countdown, setCountdown] = useState({
    days: 42,
    hours: 11,
    minutes: 28,
    seconds: 15,
  });
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [attending, setAttending] = useState("Joyfully Attending");
  const [rsvpDone, setRsvpDone] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const target = new Date(demo.targetDateIso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, minutes, seconds });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [demo.targetDateIso]);

  function handleShare() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <div style={{ backgroundColor: demo.bg }} className="min-h-screen text-[#242424]">
      {/* Sample Preview Sticky Banner */}
      <div className="sticky top-0 z-50 bg-[#242424] text-[#F7F3ED] px-4 py-3 border-b border-white/10">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <Link
              href="/digital-invitations"
              className="inline-flex items-center gap-1.5 text-[#F7F3ED]/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to CODE &amp; KALA
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-[#E6A991]">
              <Sparkles className="w-3 h-3" />
              Interactive Sample Demo
            </span>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(
              "Digital Invitation Website"
            )}&category=${encodeURIComponent(
              demo.categoryName
            )}&design=${encodeURIComponent(demo.headline)}`}
            className="rounded-full bg-[#B9684B] text-white px-4 py-1.5 font-semibold hover:bg-[#9B5238] transition-colors"
          >
            Request This Design
          </Link>
        </div>
      </div>

      {/* Arch Invitation Hero */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center">
        <div
          className="rounded-t-[110px] sm:rounded-t-[180px] rounded-b-[28px] sm:rounded-b-[36px] bg-white border px-5 sm:px-14 py-12 sm:py-20 shadow-xl shadow-[#242424]/5"
          style={{ borderColor: `${demo.accent}45` }}
        >
          <p
            className="text-[11px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.28em] font-semibold"
            style={{ color: demo.accent }}
          >
            {demo.badge}
          </p>
          <p className="text-sm text-[#4A4642] mt-4">{demo.hostsLine}</p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#242424] font-medium mt-4 leading-tight">
            {demo.headline}
          </h1>

          <div
            className="w-20 h-px mx-auto my-6"
            style={{ backgroundColor: demo.accent }}
          />

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-[#4A4642]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" style={{ color: demo.accent }} />
              {demo.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" style={{ color: demo.accent }} />
              {demo.locationLabel}
            </span>
          </div>

          {/* Live Countdown */}
          <div className="mt-10 grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Mins", value: countdown.minutes },
              { label: "Secs", value: countdown.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl py-3.5 px-2 border"
                style={{
                  backgroundColor: demo.bg,
                  borderColor: `${demo.accent}30`,
                }}
              >
                <div className="font-serif text-2xl sm:text-3xl text-[#242424]">
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-[#4A4642] mt-0.5">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#rsvp"
              className="rounded-full text-white px-7 py-3 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{ backgroundColor: demo.accent }}
            >
              RSVP Now
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#242424]/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] hover:border-[#B9684B] transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? "Link Copied!" : "Share Invite"}
            </button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 text-center space-y-4">
        <Heart className="w-5 h-5 mx-auto" style={{ color: demo.accent }} />
        <h2 className="font-serif text-3xl sm:text-4xl text-[#242424]">
          {demo.storyTitle}
        </h2>
        <p className="text-[#4A4642] leading-relaxed">{demo.storyText}</p>
      </section>

      {/* Event Itinerary */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="text-center mb-10">
          <p
            className="text-xs uppercase tracking-[0.25em] font-semibold"
            style={{ color: demo.accent }}
          >
            Celebration Schedule
          </p>
          <h2 className="font-serif text-4xl text-[#242424] mt-2">
            Events &amp; Timings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {demo.events.map((ev) => (
            <div
              key={ev.name}
              className="rounded-3xl bg-white border p-6 space-y-2.5 shadow-xs"
              style={{ borderColor: `${demo.accent}30` }}
            >
              <h3 className="font-serif text-2xl text-[#242424]">{ev.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: demo.accent }}>
                <Clock className="w-3.5 h-3.5" />
                {ev.date} · {ev.time}
              </p>
              <p className="text-sm text-[#4A4642] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0 text-[#4A4642]" />
                {ev.venue}
              </p>
              <p className="text-xs text-[#4A4642]/80 pt-1">
                Dress Code: <span className="font-medium text-[#242424]">{ev.attire}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Demo RSVP */}
      <section id="rsvp" className="max-w-xl mx-auto px-4 sm:px-6 pb-20">
        <div
          className="rounded-3xl bg-white border p-8 text-center space-y-5 shadow-sm"
          style={{ borderColor: `${demo.accent}35` }}
        >
          <p
            className="text-xs uppercase tracking-[0.24em] font-semibold"
            style={{ color: demo.accent }}
          >
            Interactive RSVP Preview
          </p>
          <h2 className="font-serif text-3xl text-[#242424]">
            Will You Join Us?
          </h2>

          {rsvpDone ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-900 space-y-2">
              <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
              <p className="font-semibold text-sm">
                Thank you, {guestName || "Guest"}!
              </p>
              <p className="text-xs">
                This is a sample RSVP confirmation ({attending}, {guestCount}{" "}
                guest(s)). In your real CODE &amp; KALA invitation, responses go
                directly to your private guest list or WhatsApp!
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRsvpDone(true);
              }}
              className="space-y-4 text-left"
            >
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#B9684B]"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={attending}
                  onChange={(e) => setAttending(e.target.value)}
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3 py-3 text-sm"
                >
                  <option>Joyfully Attending</option>
                  <option>Sending Warm Wishes</option>
                </select>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="rounded-xl bg-[#F7F3ED] border border-[#242424]/15 px-3 py-3 text-sm"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Family</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-full text-white py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: demo.accent }}
              >
                Confirm Sample RSVP
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-[#4A4642] mt-8">
          Sample Digital Invitation crafted by{" "}
          <Link href="/" className="font-semibold text-[#B9684B] underline">
            CODE &amp; KALA
          </Link>{" "}
          — Where Creativity Meets Technology.
        </p>
      </section>
    </div>
  );
}
