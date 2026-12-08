"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, QrCode, UtensilsCrossed } from "lucide-react";
import type { HomepageContentSetting } from "@/types/database";

export function HeroSection({
  homepageContent,
}: {
  homepageContent: HomepageContentSetting;
}) {
  return (
    <section className="relative min-h-[540px] overflow-hidden bg-[#202020] px-4 py-16 text-[#FFF8EF] sm:min-h-[600px] sm:px-6 sm:py-24">
      {/* Storefront Background Image */}
      <Image
        src="/images/hero-storefront.jpg"
        alt="Rubels and Angels restaurant storefront"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Rich Gradient Overlay */}
      <div
        className="absolute inset-0 bg-linear-to-t from-[#202020]/95 via-[#202020]/75 to-[#202020]/50 sm:bg-linear-to-r sm:from-[#202020]/95 sm:via-[#202020]/75 sm:to-[#202020]/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F49A36]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#202020]/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F49A36] backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5" />
            5 Lagos Branches
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-6xl">
            {homepageContent.hero_title}
          </h1>

          <p className="mt-2 font-display text-xl font-bold italic text-[#F49A36] sm:text-2xl">
            &ldquo;{homepageContent.hero_motto}&rdquo;
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#E8DFD3] sm:text-base">
            {homepageContent.hero_subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#F49A36] px-6 text-sm font-extrabold text-[#202020] shadow-lg transition hover:scale-[1.02] hover:bg-[#e58a24]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Explore Menu
            </Link>
            <Link
              href="/branches"
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/25 bg-[#202020]/60 px-6 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              <MapPin className="h-4 w-4 text-[#F49A36]" />
              Find a Branch
            </Link>
            <Link
              href="/welcome"
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[#F49A36]/50 bg-[#202020]/60 px-5 text-sm font-bold text-[#F49A36] backdrop-blur-xs transition hover:bg-[#F49A36]/15"
            >
              <QrCode className="h-4 w-4" />
              QR Dining Hub
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

