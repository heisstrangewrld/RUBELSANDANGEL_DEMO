import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Star } from "lucide-react";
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
      {/* B. HERO */}
      <HeroSection homepageContent={homepageContent} />

      {/* C, D & E. BESTSELLERS, POPULAR & OTHER DISHES */}
      <HomepageDishShowcase menuItems={menuItems} categories={categories} />

      {/* F. OUR PROMISE */}
      <section className="border-y border-[#2E2A25] bg-[#1B2B1F] px-4 py-12 text-white sm:px-6 sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#F49A36]">
              <ShieldCheck className="h-4 w-4" />
              {homepageContent.promise_title}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              We do food right... every single day.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              {homepageContent.promise_body}
            </p>
          </div>
          <Link
            href="/payment"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-[#F49A36] px-6 text-sm font-extrabold text-[#202020] hover:bg-[#e58a24]"
          >
            <Gift className="h-4 w-4" />
            Pay &amp; Earn Rewards
          </Link>
        </div>
      </section>

      {/* G. CUSTOMER REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
              Verified Feedback
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
              What Guests Are Saying
            </h2>
          </div>
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#FFF8EF] hover:text-[#F49A36]"
          >
            Read All Reviews
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-8 text-center">
            <p className="text-sm text-[#A89F94]">
              Dined with us recently? Share your experience and unlock exclusive
              rewards.
            </p>
            <Link
              href="/payment#review-section"
              className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#F49A36] px-5 text-xs font-bold text-[#111111]"
            >
              Leave a Review
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6 shadow-2xs"
              >
                <div className="flex items-center gap-0.5 text-[#F49A36]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? "fill-[#F49A36]"
                          : "text-[#3A352F]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 line-clamp-4 text-sm text-[#CFC6BA]">
                  &ldquo;{review.review_text}&rdquo;
                </p>
                <p className="mt-4 text-xs font-bold text-[#FFF8EF]">
                  {review.customer_name}
                  {review.branch?.name ? ` • ${review.branch.name}` : ""}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
