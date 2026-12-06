"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Sparkles, Star } from "lucide-react";
import { DishCard } from "@/components/menu/DishCard";
import { cn } from "@/lib/utils/cn";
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
    <div className="space-y-14 py-12 sm:py-16">
      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                <Flame className="h-3.5 w-3.5" />
                Guest Favourites
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
                Bestseller Dishes
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#202020] hover:text-[#F49A36]"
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
        <section className="bg-white/75 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#314A37]">
                  <Star className="h-3.5 w-3.5" />
                  Fresh From Our Kitchen
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
                  Popular Dishes
                </h2>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#202020] hover:text-[#F49A36]"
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

      {/* Other Dishes with Interactive Category Filter */}
      {otherDishes.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                <Sparkles className="h-3.5 w-3.5" />
                Explore More
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
                Other Dishes
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#202020] hover:text-[#F49A36]"
            >
              Browse Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive Category Pills */}
          {categories.length > 0 && (
            <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                  selectedCategory === "all"
                    ? "bg-[#202020] text-[#FFF8EF]"
                    : "border border-[#EDE2D4] bg-white text-[#555555] hover:border-[#F49A36]"
                )}
              >
                All Dishes
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition",
                    selectedCategory === cat.slug
                      ? "bg-[#F49A36] text-[#202020]"
                      : "border border-[#EDE2D4] bg-white text-[#555555] hover:border-[#F49A36]"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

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
    </div>
  );
}
