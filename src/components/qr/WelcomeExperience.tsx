"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CreditCard,
  Dumbbell,
  Gift,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function WelcomeExperience() {
  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-16">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E50914]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center"
        >
          <BrandLogo brand="JUSTFUN" size="lg" showTagline />

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Welcome! What brings you here today?
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#A1A1A1] sm:text-base">
            Explore the JUSTFUN menu, settle your bill &amp; earn rewards, or
            discover JUSTFITT fitness memberships.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-3">
          {/* CARD ONE: ABOUT TO EAT? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <Link
              href="/menu"
              className="group flex h-full flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-7 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914] transition-transform group-hover:scale-105">
                  <UtensilsCrossed className="h-7 w-7" />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E50914]">
                  <Sparkles className="h-3.5 w-3.5" />
                  JUSTFUN Dining
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-white">
                  ABOUT TO EAT?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1A1]">
                  Discover delicious meals, explore our menu and place your
                  order.
                </p>
              </div>

              <div className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#E50914] px-4 text-xs font-extrabold tracking-wide text-white transition-colors group-hover:bg-[#F41B26]">
                <span>EXPLORE MENU</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>

          {/* CARD TWO: FINISHED EATING? */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 }}
          >
            <Link
              href="/payment"
              className="group flex h-full flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#151515] p-7 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914] transition-transform group-hover:scale-105">
                  <CreditCard className="h-7 w-7" />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E50914]">
                  <Gift className="h-3.5 w-3.5" />
                  Payment &amp; Rewards
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-white">
                  FINISHED EATING?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1A1]">
                  Make your payment, tell us about your experience and enjoy
                  rewards.
                </p>
              </div>

              <div className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-4 text-xs font-extrabold tracking-wide text-white transition-colors group-hover:bg-[#E50914]">
                <span>PAY &amp; REVIEW</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>

          {/* CARD THREE: JUSTFITT GYM */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Link
              href="/justfitt"
              className="group flex h-full flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-7 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[#E50914]"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914] transition-transform group-hover:scale-105">
                  <Dumbbell className="h-7 w-7" />
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E50914]">
                  Fitness &amp; Wellness
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-white">
                  READY TO TRAIN?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1A1]">
                  Explore JUSTFITT programmes, trainers, and gym memberships.
                </p>
              </div>

              <div className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#E50914]/50 bg-[#151515] px-4 text-xs font-extrabold tracking-wide text-white transition-colors group-hover:bg-[#E50914]">
                <span>EXPLORE JUSTFITT</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
