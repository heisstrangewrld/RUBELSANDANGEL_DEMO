"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Sparkles, Star } from "lucide-react";
import { DishCard } from "@/components/menu/DishCard";
import { CategoryCarousel } from "@/components/menu/CategoryCarousel";
import type { Category, MenuItem } from "@/types/database";

const cardMotion = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, delay: Math.min(index * 0.05, 0.25) },
  }),
};

export function HomepageDishShowcase({
  menuItems,
  categories,
}: {
  menuItems: MenuItem[];
  categories: Category[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredByCategory = useMemo(() => {
    if (selectedCategory === "all") return menuItems;
    return menuItems.filter((i) => i.category?.slug === selectedCategory);
  }, [menuItems, selectedCategory]);

  const bestsellers = useMemo(
    () => menuItems.filter((i) => i.is_bestseller).slice(0, 3),
    [menuItems]
  );

  const popular = useMemo(
    () =>
      menuItems
        .filter((i) => i.is_popular && !bestsellers.some((b) => b.id === i.id))
        .slice(0, 3),
    [menuItems, bestsellers]
  );

  const otherDishes = useMemo(() => {
    if (selectedCategory !== "all") return filteredByCategory.slice(0, 6);
    const usedIds = new Set([
      ...bestsellers.map((b) => b.id),
      ...popular.map((p) => p.id),
    ]);
    const remaining = menuItems.filter((i) => !usedIds.has(i.id));
    return remaining.length > 0
      ? remaining.slice(0, 6)
      : menuItems.slice(0, 6);
  }, [selectedCategory, filteredByCategory, menuItems, bestsellers, popular]);

  return (
    <div className="space-y-14 py-10 sm:py-14">
      {/* Category Carousel right after Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <CategoryCarousel
          categories={categories}
          selectedSlug={selectedCategory}
          onSelect={setSelectedCategory}
          title="Explore Our Categories"
        />
      </section>

      {/* Filtered Category View when a specific category is clicked */}
      {selectedCategory !== "all" ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                Selected Category
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
                {categories.find((c) => c.slug === selectedCategory)?.name ??
                  "Category"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="text-xs font-bold text-[#F49A36] hover:underline"
            >
              Show All Sections
            </button>
          </div>

          {filteredByCategory.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#33302B] bg-[#1A1A1A] p-8 text-center">
              <p className="text-sm font-semibold text-[#FFF8EF]">
                Dishes for this category can be added in Admin → Menu.
              </p>
              <Link
                href="/menu"
                className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#F49A36] px-5 text-xs font-bold text-[#202020]"
              >
                Browse Full Menu
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredByCategory.map((dish, idx) => (
                <motion.div
                  key={dish.id}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={cardMotion}
                >
                  <DishCard item={dish} />
                </motion.div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                <Flame className="h-3.5 w-3.5" />
                Guest Favourites
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
                Bestseller Dishes
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#FFF8EF] hover:text-[#F49A36]"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestsellers.map((dish, idx) => (
              <motion.div
                key={dish.id}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={cardMotion}
              >
                <DishCard item={dish} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Popular Dishes */}
      {popular.length > 0 && (
        <section className="border-y border-[#2E2A25] bg-[#161616] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400">
                  <Star className="h-3.5 w-3.5" />
                  Fresh From Our Kitchen
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
                  Popular Dishes
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#FFF8EF] hover:text-[#F49A36]"
              >
                Explore All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((dish, idx) => (
                <motion.div
                  key={dish.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={cardMotion}
                >
                  <DishCard item={dish} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Dishes */}
      {otherDishes.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                <Sparkles className="h-3.5 w-3.5" />
                Explore More
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
                Other Dishes
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#FFF8EF] hover:text-[#F49A36]"
            >
              Browse Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherDishes.map((dish, idx) => (
              <motion.div
                key={dish.id}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={cardMotion}
              >
                <DishCard item={dish} />
              </motion.div>
            ))}
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
}

