"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import type { Category } from "@/types/database";

export function CategoryCarousel({
  categories,
  selectedSlug,
  onSelect,
  title = "Browse by Category",
}: {
  categories: Category[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  title?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(260, el.clientWidth * 0.7);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (categories.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#202020]">
          {title}
        </h3>
        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => scrollByAmount("left")}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EDE2D4] bg-white text-[#202020] shadow-2xs transition hover:border-[#F49A36] hover:bg-[#FFF8EF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => scrollByAmount("right")}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EDE2D4] bg-white text-[#202020] shadow-2xs transition hover:border-[#F49A36] hover:bg-[#FFF8EF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 scroll-smooth"
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect("all")}
          className={cn(
            "flex shrink-0 snap-start items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition-all",
            selectedSlug === "all"
              ? "border-[#202020] bg-[#202020] text-[#FFF8EF] shadow-sm"
              : "border-[#EDE2D4] bg-white text-[#444444] hover:border-[#F49A36] hover:text-[#202020]"
          )}
        >
          <Utensils className="h-3.5 w-3.5 text-[#F49A36]" />
          <span>All Categories</span>
        </motion.button>

        {categories.map((cat) => {
          const active = selectedSlug === cat.slug;
          return (
            <motion.button
              key={cat.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(cat.slug)}
              className={cn(
                "flex shrink-0 snap-start items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-all",
                active
                  ? "border-[#F49A36] bg-[#F49A36] text-[#202020] shadow-sm"
                  : "border-[#EDE2D4] bg-white text-[#444444] hover:border-[#F49A36] hover:bg-[#FFF8EF] hover:text-[#202020]"
              )}
            >
              <span>{cat.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
