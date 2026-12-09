import type { Metadata } from "next";
import Link from "next/link";
import { Dumbbell, ShieldCheck, Sparkles, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getPublicSiteSettings } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "About JUSTFUN",
  description:
    "Learn about JUSTFUN (Dining & Hospitality) and JUSTFITT (Gym, Fitness & Wellness) — two connected experiences under one lifestyle brand.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getPublicSiteSettings();
  const { aboutContent } = settings;

  const sections = [
    {
      title: "Our Story",
      body: aboutContent.our_story,
      icon: Sparkles,
    },
    {
      title: "JUSTFUN Dining Philosophy",
      body: aboutContent.food_philosophy,
      icon: UtensilsCrossed,
    },
    {
      title: "Commitment to Quality",
      body: aboutContent.quality_commitment,
      icon: ShieldCheck,
    },
    {
      title: "JUSTFITT & Lifestyle Experience",
      body: aboutContent.restaurant_experience,
      icon: Dumbbell,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-8 text-white sm:p-12">
        <BrandLogo brand="JUSTFUN" size="lg" showTagline />
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          {aboutContent.headline || "Dining, Fitness & Lifestyle — Connected."}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
          JUSTFUN brings together elevated dining and hospitality with JUSTFITT
          — our dedicated gym, fitness, and wellness division. Authentic brand
          copy and photos can be updated anytime from the Admin Dashboard.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <section
              key={section.title}
              className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-white">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                {section.body}
              </p>
            </section>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/menu"
          className="inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-6 text-sm font-bold text-white"
        >
          Explore JUSTFUN Menu
        </Link>
        <Link
          href="/justfitt"
          className="inline-flex h-11 items-center rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-6 text-sm font-bold text-white hover:border-[#E50914]"
        >
          Explore JUSTFITT Gym
        </Link>
      </div>
    </div>
  );
}
