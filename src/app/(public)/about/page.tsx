import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Sparkles, UtensilsCrossed, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getActiveBranches, getPublicSiteSettings } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rubels and Angels — We do food right... Our story, food philosophy, quality commitment, and five Lagos locations.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [settings, branches] = await Promise.all([
    getPublicSiteSettings(),
    getActiveBranches(),
  ]);
  const { aboutContent } = settings;

  const sections = [
    {
      title: "Our Story",
      body: aboutContent.our_story,
      icon: Sparkles,
    },
    {
      title: "Our Food Philosophy",
      body: aboutContent.food_philosophy,
      icon: UtensilsCrossed,
    },
    {
      title: "Our Commitment to Quality",
      body: aboutContent.quality_commitment,
      icon: ShieldCheck,
    },
    {
      title: "Our Restaurant Experience",
      body: aboutContent.restaurant_experience,
      icon: MapPin,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-8 text-[#FFF8EF] sm:p-12">
        <BrandLogo size="lg" showMotto dark />
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          {aboutContent.headline || "We do food right..."}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CFC6BA] sm:text-base">
          An established Nigerian restaurant brand serving guests across five
          Lagos locations. Authentic story and photographs are managed directly
          through the Rubels and Angels Admin Dashboard.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <section
              key={section.title}
              className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6 shadow-2xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F49A36]/15 text-[#F49A36]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#FFF8EF]">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CFC6BA]">
                {section.body}
              </p>
            </section>
          );
        })}
      </div>

      {/* Five Lagos Locations */}
      <section className="mt-12 rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-[#FFF8EF]">
          Our Five Lagos Locations
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <Link
              key={b.id}
              href={`/branches/${b.slug}`}
              className="rounded-2xl border border-[#33302B] bg-[#242424] p-4 transition hover:border-[#F49A36]"
            >
              <p className="font-bold text-[#FFF8EF]">{b.name}</p>
              <p className="mt-1 text-xs text-[#A89F94]">{b.address}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

