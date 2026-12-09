"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Dumbbell, Flame, ShoppingBag, UtensilsCrossed } from "lucide-react";
import type { HomepageContentSetting } from "@/types/database";

export function HeroSection({
  homepageContent,
}: {
  homepageContent: HomepageContentSetting;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#2A2A2A] bg-[#090909] px-4 py-16 text-white sm:px-6 sm:py-24">
      {/* Subtle Red Ambient Glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#E50914]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#E50914]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] bg-[#151515] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
            <Flame className="h-3.5 w-3.5" />
            JUSTFUN Dining · JUSTFITT Gym
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
            {homepageContent.hero_title || "JUSTFUN"}
          </h1>

          <p className="mt-2 font-display text-xl font-bold text-[#E50914] sm:text-2xl">
            {homepageContent.hero_motto || "Eat Well. Train Hard. Live Better."}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            {homepageContent.hero_subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#E50914] px-6 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#F41B26]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Explore Menu
            </Link>
            <Link
              href="/justfitt"
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-6 text-sm font-bold text-white transition hover:border-[#E50914]"
            >
              <Dumbbell className="h-4 w-4 text-[#E50914]" />
              Discover JUSTFITT
            </Link>
            <Link
              href="/order"
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[#2A2A2A] bg-[#151515] px-5 text-sm font-bold text-[#A1A1A1] transition hover:text-white"
            >
              <ShoppingBag className="h-4 w-4 text-[#E50914]" />
              Order Online
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
