"use client";

import { useState } from "react";
import { CheckCircle2, ImagePlus, Loader2, Send, X } from "lucide-react";

const SERVICE_OPTIONS = [
  "Digital Invitation Website",
  "Website Development",
  "Graphic Design & Branding",
  "Complete Brand & Website Package",
  "Custom Digital Project",
];

const INVITATION_CATEGORY_OPTIONS = [
  "Wedding Invitations — Traditional Indian",
  "Wedding Invitations — Royal / Luxury",
  "Wedding Invitations — Floral / Minimalist / Modern",
  "Birthday Invitations — Kids / First Birthday",
  "Birthday Invitations — Princess / Superhero Theme",
  "Birthday Invitations — Minimal / Adult Birthday",
  "Engagement Invitations",
  "Anniversary Invitations (Romantic / Silver / Golden Jubilee)",
  "Baby Shower / Naming Ceremony",
  "Housewarming (Griha Pravesh)",
  "Graduation / Festival / Custom Invitation",
];

const BUDGET_OPTIONS = [
  "Under ₹5,000 / $60",
  "₹5,000 – ₹15,000 / $60 – $180",
  "₹15,000 – ₹35,000 / $180 – $420",
  "₹35,000 – ₹75,000 / $420 – $900",
  "₹75,000+ / $900+",
  "Not sure yet — Please advise",
];

export function EnquiryForm({
  defaultService = "",
  defaultCategory = "",
  defaultDesign = "",
}: {
  defaultService?: string;
  defaultCategory?: string;
  defaultDesign?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [serviceRequired, setServiceRequired] = useState(
    defaultService || "Digital Invitation Website"
  );
  const [invitationCategory, setInvitationCategory] = useState(defaultCategory);
  const [eventDate, setEventDate] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [projectDescription, setProjectDescription] = useState(
    defaultDesign
      ? `I would like to enquire about a custom design inspired by "${defaultDesign}". `
      : ""
  );
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setReferenceFile(null);
      setPreviewUrl(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Reference image must be smaller than 5 MB.");
      return;
    }
    setError("");
    setReferenceFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccessMsg("");

    try {
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("email", email);
      formData.append("whatsapp", whatsapp);
      formData.append("service_required", serviceRequired);
      formData.append("invitation_category", invitationCategory);
      formData.append("event_date", eventDate);
      formData.append("budget_range", budgetRange);
      formData.append("project_description", projectDescription);
      formData.append("company_website", honeypot);
      if (referenceFile) {
        formData.append("reference_image", referenceFile);
      }

      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Your enquiry has been saved and our team will contact you soon."
      );
      setFullName("");
      setEmail("");
      setWhatsapp("");
      setEventDate("");
      setBudgetRange("");
      setProjectDescription("");
      setReferenceFile(null);
      setPreviewUrl(null);
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-[#242424]/10 p-6 sm:p-9 shadow-sm space-y-6"
    >
      <div>
        <h2 className="font-serif text-3xl text-[#242424] font-medium">
          Share Your Project Details
        </h2>
        <p className="text-sm text-[#4A4642] mt-1.5">
          Fill in the form below and we&apos;ll get back to you within 24 hours
          with ideas, timeline, and a tailored quote.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="company_website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {successMsg && (
        <div
          role="status"
          className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed">
            <p className="font-semibold">Enquiry Submitted Successfully</p>
            <p className="mt-0.5">{successMsg}</p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Full Name *
          </label>
          <input
            id="full_name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Priya Sharma"
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="whatsapp"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            WhatsApp Number *
          </label>
          <input
            id="whatsapp"
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service_required"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Service Required *
          </label>
          <select
            id="service_required"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="invitation_category"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Invitation Category (if applicable)
          </label>
          <select
            id="invitation_category"
            value={invitationCategory}
            onChange={(e) => setInvitationCategory(e.target.value)}
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          >
            <option value="">Not applicable / Select an invitation style…</option>
            {defaultCategory &&
              !INVITATION_CATEGORY_OPTIONS.includes(defaultCategory) && (
                <option value={defaultCategory}>{defaultCategory}</option>
              )}
            {INVITATION_CATEGORY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="event_date"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Event / Launch Date (Optional)
          </label>
          <input
            id="event_date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="budget_range"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
          >
            Budget Range (Optional)
          </label>
          <select
            id="budget_range"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
          >
            <option value="">Select budget range…</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="project_description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
        >
          Project Description *
        </label>
        <textarea
          id="project_description"
          required
          rows={4}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Tell us about your event, preferred theme, number of functions, or website requirements…"
          className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm text-[#242424] focus:bg-white focus:border-[#B9684B] focus:outline-none"
        />
      </div>

      {/* Reference Image Upload */}
      <div>
        <label
          htmlFor="reference_image"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-2"
        >
          Reference Image Upload (Optional · Max 5 MB)
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <label
            htmlFor="reference_image"
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-dashed border-[#B9684B]/50 bg-[#F7F3ED]/70 px-4 py-3 text-sm text-[#242424] hover:bg-[#F3E5DE]/60 transition-colors"
          >
            <ImagePlus className="w-4 h-4 text-[#B9684B]" />
            <span>
              {referenceFile ? referenceFile.name : "Upload inspiration image"}
            </span>
          </label>
          <input
            id="reference_image"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          {previewUrl && (
            <div className="relative inline-flex items-center gap-2 rounded-xl border border-[#242424]/15 p-1.5 bg-[#F7F3ED]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Reference preview"
                className="w-12 h-12 rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setReferenceFile(null);
                  setPreviewUrl(null);
                }}
                aria-label="Remove image"
                className="p-1 text-[#4A4642] hover:text-rose-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#B9684B] text-white px-8 py-3.5 text-sm font-semibold hover:bg-[#9B5238] disabled:opacity-60 transition-colors shadow-sm"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting Enquiry…
          </>
        ) : (
          <>
            Submit Enquiry
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
