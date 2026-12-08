"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, UtensilsCrossed } from "lucide-react";
import { DishCard } from "@/components/menu/DishCard";
import { CategoryCarousel } from "@/components/menu/CategoryCarousel";
import { EmptyState } from "@/components/ui/EmptyState";
import { BranchSelector } from "@/components/layout/BranchSelector";
import type { Category, MenuItem } from "@/types/database";

export function MenuBrowser({
  items,
  categories,
  activeCategorySlug,
}: {
  items: MenuItem[];
  categories: Category[];
  activeCategorySlug?: string;
}) {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>(
    activeCategorySlug ?? "all"
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCat === "all" || item.category?.slug === selectedCat;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q) ||
        (item.category?.name ?? "").toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [items, search, selectedCat]);

  const bestsellers = useMemo(
    () => items.filter((i) => i.is_bestseller && i.is_available),
    [items]
  );
  const popular = useMemo(
    () => items.filter((i) => i.is_popular && i.is_available),
    [items]
  );
  const recommended = useMemo(
    () => items.filter((i) => i.is_recommended && i.is_available),
    [items]
  );

  const showCuratedSections =
    !search.trim() && selectedCat === "all" && !activeCategorySlug;

  return (
    <div className="space-y-10">
      {/* Top Controls */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A89F94]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jollof, grills, swallow, drinks..."
            aria-label="Search menu"
            className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] pl-10 pr-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
          />
        </div>
        <BranchSelector />
      </div>

      {/* Category Carousel */}
      <CategoryCarousel
        categories={categories}
        selectedSlug={selectedCat}
        onSelect={setSelectedCat}
        title="Menu Categories"
      />

      {/* Curated Sections */}
      {showCuratedSections && bestsellers.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#FFF8EF]">
              Bestsellers
            </h2>
            <span className="text-xs font-semibold text-[#F49A36]">
              Guest Favourites
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bestsellers.slice(0, 6).map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {showCuratedSections && popular.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#FFF8EF]">
              Popular Dishes
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.slice(0, 6).map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {showCuratedSections && recommended.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#FFF8EF]">
              Recommended Meals
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.slice(0, 6).map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Full / Filtered Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-[#FFF8EF]">
            {selectedCat === "all"
              ? "Full Menu"
              : categories.find((c) => c.slug === selectedCat)?.name ?? "Menu"}
          </h2>
          <span className="text-xs font-semibold text-[#A89F94]">
            {filteredItems.length} dish{filteredItems.length === 1 ? "" : "es"}
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState
            icon={<UtensilsCrossed className="h-6 w-6" />}
            title="No dishes found"
            description={
              items.length === 0
                ? "Menu items have not been added yet. Administrators can add dishes and categories from the Admin Dashboard."
                : "Try clearing your search or selecting another category."
            }
            action={
              search || selectedCat !== "all" ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCat("all");
                  }}
                  className="rounded-xl bg-[#F49A36] px-4 py-2 text-xs font-bold text-[#202020]"
                >
                  Reset Filters
                </button>
              ) : (
                <Link
                  href="/branches"
                  className="rounded-xl bg-[#202020] px-4 py-2 text-xs font-bold text-white"
                >
                  View Our 5 Lagos Branches
                </Link>
              )
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

