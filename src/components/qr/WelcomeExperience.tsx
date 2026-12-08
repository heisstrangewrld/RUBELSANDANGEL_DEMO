"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CreditCard,
  Gift,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BranchSelector } from "@/components/layout/BranchSelector";
import { useBranch } from "@/components/providers/AppProviders";

export function WelcomeExperience({
  initialBranchSlug,
}: {
  initialBranchSlug?: string;
}) {
  const { selectedBranch, selectBranchBySlug } = useBranch();

  useEffect(() => {
    if (initialBranchSlug) {
      selectBranchBySlug(initialBranchSlug);
    }
  }, [initialBranchSlug, selectBranchBySlug]);

  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-16">
      {/* Subtle warm radial accent */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F49A36]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center"
        >
          <BrandLogo size="lg" showMotto />

          {selectedBranch && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#33302B] bg-[#1A1A1A] px-4 py-1.5 text-xs font-semibold text-[#FFF8EF] shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-[#F49A36]" />
              <span>{selectedBranch.name} Branch</span>
            </div>
          )}

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#FFF8EF] sm:text-4xl">
            Welcome! What brings you here today?
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#A89F94] sm:text-base">
            Choose an option below to explore our dishes or settle your bill and
            unlock dining rewards.
          </p>
        </motion.div>

        {/* Two Large Interactive Journey Cards */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2">
          {/* CARD ONE: ABOUT TO EAT? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <Link
              href="/menu"
              className="group flex h-full flex-col justify-between rounded-3xl border-2 border-[#F49A36]/40 bg-[#1A1A1A] p-7 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#F49A36] hover:shadow-xl"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F49A36]/15 text-[#F49A36] transition-transform group-hover:scale-105">
                  <UtensilsCrossed className="h-7 w-7" />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#F49A36]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Dine-in &amp; WhatsApp Order
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#FFF8EF]">
                  ABOUT TO EAT?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC6BA]">
                  Discover delicious meals, explore our menu and find your next
                  favourite.
                </p>
              </div>

              <div className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#F49A36] px-5 text-sm font-extrabold tracking-wide text-[#111111] shadow-xs transition-colors group-hover:bg-[#e58a24]">
                <span>EXPLORE MENU</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>

          {/* CARD TWO: FINISHED EATING? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <Link
              href="/payment"
              className="group flex h-full flex-col justify-between rounded-3xl border-2 border-[#314A37]/60 bg-[#18221B] p-7 text-left text-[#FFF8EF] shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#F49A36] hover:shadow-xl"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F49A36]/20 text-[#F49A36] transition-transform group-hover:scale-105">
                  <CreditCard className="h-7 w-7" />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#F49A36]">
                  <Gift className="h-3.5 w-3.5" />
                  Payment &amp; Rewards
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-white">
                  FINISHED EATING?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC6BA]">
                  Make your payment, tell us about your experience and enjoy
                  exclusive rewards.
                </p>
              </div>

              <div className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#FFF8EF] px-5 text-sm font-extrabold tracking-wide text-[#111111] transition-colors group-hover:bg-[#F49A36]">
                <span>PAY &amp; REVIEW</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Branch Switcher */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#2E2A25] bg-[#1A1A1A] p-4 sm:flex-row sm:gap-4">
          <span className="text-xs font-semibold text-[#A89F94]">
            Dining at a different Lagos branch?
          </span>
          <BranchSelector compact />
        </div>
      </div>
    </section>
  );
}

