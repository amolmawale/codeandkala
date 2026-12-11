"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { PortfolioItem, PortfolioType } from "@/lib/types";
import { PortfolioCard } from "./PortfolioCard";

const TYPE_FILTERS: Array<{ value: "all" | PortfolioType; label: string }> = [
  { value: "all", label: "All Showcase" },
  { value: "invitation", label: "Digital Invitations" },
  { value: "website", label: "Website Design" },
  { value: "branding", label: "Branding & Graphic Design" },
];

export function PortfolioExplorer({
  items,
  initialType = "all",
  hideTypeFilter = false,
  subcategories,
}: {
  items: PortfolioItem[];
  initialType?: "all" | PortfolioType;
  hideTypeFilter?: boolean;
  subcategories?: string[];
}) {
  const [selectedType, setSelectedType] = useState<"all" | PortfolioType>(
    initialType
  );
  const [selectedSub, setSelectedSub] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (!hideTypeFilter && selectedType !== "all" && item.type !== selectedType) {
        return false;
      }
      if (
        subcategories &&
        selectedSub !== "All" &&
        item.subcategory.toLowerCase() !== selectedSub.toLowerCase() &&
        !item.tags.some((t) => t.toLowerCase() === selectedSub.toLowerCase())
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${item.title} ${item.category_label} ${item.subcategory} ${item.short_description} ${item.tags.join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [items, selectedType, selectedSub, query, hideTypeFilter, subcategories]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white rounded-3xl border border-[#242424]/10 p-4">
        <div className="flex flex-wrap items-center gap-2">
          {!hideTypeFilter &&
            TYPE_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setSelectedType(f.value)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  selectedType === f.value
                    ? "bg-[#242424] text-white"
                    : "bg-[#F7F3ED] text-[#4A4642] hover:text-[#B9684B]"
                }`}
              >
                {f.label}
              </button>
            ))}

          {subcategories && subcategories.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setSelectedSub("All")}
                className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                  selectedSub === "All"
                    ? "bg-[#B9684B] text-white"
                    : "bg-[#F7F3ED] text-[#4A4642] hover:text-[#B9684B]"
                }`}
              >
                All Styles
              </button>
              {subcategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSub(sub)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                    selectedSub === sub
                      ? "bg-[#B9684B] text-white"
                      : "bg-[#F7F3ED] text-[#4A4642] hover:text-[#B9684B]"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#4A4642] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search designs, themes…"
            aria-label="Search designs"
            className="w-full rounded-full bg-[#F7F3ED] border border-[#242424]/10 pl-10 pr-9 py-2.5 text-sm text-[#242424] placeholder:text-[#4A4642]/70 focus:border-[#B9684B] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A4642] hover:text-[#242424]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#242424]/10 p-12 text-center">
          <p className="font-serif text-2xl text-[#242424]">
            No matching sample designs found
          </p>
          <p className="text-sm text-[#4A4642] mt-2">
            We also craft 100% custom designs tailored to your exact theme. Try
            clearing your filter or send us an enquiry!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
