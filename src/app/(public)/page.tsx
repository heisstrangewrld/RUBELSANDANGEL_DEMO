import Link from "next/link";
import {
  ArrowRight,
  Dumbbell,
  Flame,
  Gift,
  HeartPulse,
  ShieldCheck,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { HomepageDishShowcase } from "@/components/home/HomepageDishShowcase";
import {
  getActiveCategories,
  getApprovedReviews,
  getMenuItems,
  getPublicSiteSettings,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, menuItems, reviews, settings] = await Promise.all([
    getActiveCategories(),
    getMenuItems({ onlyAvailable: true }),
    getApprovedReviews(3),
    getPublicSiteSettings(),
  ]);

  const { homepageContent } = settings;

  return (
    <div>
      {/* 1. JUSTFUN HERO */}
      <HeroSection homepageContent={homepageContent} />

      {/* 2. LIFESTYLE BRAND INTRO (DINING + FITNESS CONNECTED) */}
      <section className="border-b border-[#2A2A2A] bg-[#151515] px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <Link
            href="/menu"
            className="group rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-7 transition hover:border-[#E50914]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white">
              JUSTFUN Dining &amp; Hospitality
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
              Chef-crafted meals, quick bites, platters, and seamless online or
              WhatsApp ordering designed for busy days and great nights.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
              Explore Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            href="/justfitt"
            className="group rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-7 transition hover:border-[#E50914]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
              <Dumbbell className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-white">
              JUSTFITT Gym &amp; Wellness
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
              Modern strength training, conditioning, and personal coaching —
              built as the fitness heartbeat of the JUSTFUN lifestyle.
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
              Explore JUSTFITT
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* 3. FEATURED FOOD / MENU SHOWCASE */}
      <HomepageDishShowcase menuItems={menuItems} categories={categories} />

      {/* 4. JUSTFITT GYM & MEMBERSHIP SHOWCASE */}
      <section className="border-y border-[#2A2A2A] bg-[#151515] px-4 py-14 sm:px-6 sm:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2A2A2A] bg-[#1E1E1E] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
                <Dumbbell className="h-3.5 w-3.5" />
                JUSTFITT Division
              </span>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                Fuel at JUSTFUN.{" "}
                <span className="text-[#E50914]">Train at JUSTFITT.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                Join a focused training environment equipped for strength,
                weight training, cardio, and guided personal coaching — with
                flexible membership options.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/justfitt#memberships"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#E50914] px-6 text-sm font-extrabold text-white hover:bg-[#F41B26]"
                >
                  Join JUSTFITT
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/justfitt#programmes"
                  className="inline-flex h-12 items-center rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-5 text-sm font-bold text-white hover:border-[#E50914]"
                >
                  View Programmes
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-5">
                <Flame className="h-6 w-6 text-[#E50914]" />
                <h3 className="mt-3 text-base font-bold text-white">
                  Strength &amp; Weights
                </h3>
                <p className="mt-1 text-xs text-[#A1A1A1]">
                  Structured strength zones and free weights for every level.
                </p>
              </div>
              <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-5">
                <HeartPulse className="h-6 w-6 text-[#E50914]" />
                <h3 className="mt-3 text-base font-bold text-white">
                  Cardio &amp; Conditioning
                </h3>
                <p className="mt-1 text-xs text-[#A1A1A1]">
                  High-energy endurance training and metabolic conditioning.
                </p>
              </div>
              <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-5">
                <ShieldCheck className="h-6 w-6 text-[#E50914]" />
                <h3 className="mt-3 text-base font-bold text-white">
                  Personal Training
                </h3>
                <p className="mt-1 text-xs text-[#A1A1A1]">
                  1-on-1 coaching tailored to your fitness milestones.
                </p>
              </div>
              <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-5">
                <Gift className="h-6 w-6 text-[#E50914]" />
                <h3 className="mt-3 text-base font-bold text-white">
                  Unified Profile
                </h3>
                <p className="mt-1 text-xs text-[#A1A1A1]">
                  Track food orders and gym membership status in one account.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE JUSTFUN */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914]/15 px-3 py-1 text-xs font-bold text-[#E50914]">
              <ShieldCheck className="h-4 w-4" />
              {homepageContent.promise_title}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Great food. Purposeful fitness.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
              {homepageContent.promise_body}
            </p>
          </div>
          <Link
            href="/payment"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-[#E50914] px-6 text-sm font-extrabold text-white hover:bg-[#F41B26]"
          >
            <Gift className="h-4 w-4" />
            Pay &amp; Earn Rewards
          </Link>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS + CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Verified Feedback
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              What Guests Are Saying
            </h2>
          </div>
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1 text-sm font-bold text-white hover:text-[#E50914]"
          >
            Read All Reviews
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-8 text-center">
            <p className="text-sm text-[#A1A1A1]">
              Dined with us recently? Share your experience and unlock exclusive
              JUSTFUN rewards.
            </p>
            <Link
              href="/payment#review-section"
              className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#E50914] px-5 text-xs font-bold text-white"
            >
              Leave a Review
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6"
              >
                <div className="flex items-center gap-0.5 text-[#E50914]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? "fill-[#E50914]"
                          : "text-[#2A2A2A]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 line-clamp-4 text-sm text-[#D4D4D4]">
                  &ldquo;{review.review_text}&rdquo;
                </p>
                <p className="mt-4 text-xs font-bold text-white">
                  {review.customer_name}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
