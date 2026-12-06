import Link from "next/link";
import {
  ArrowRight,
  Gift,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { DishCard } from "@/components/menu/DishCard";
import { BranchCard } from "@/components/branches/BranchCard";
import { HeroSection } from "@/components/home/HeroSection";
import {
  getActiveBranches,
  getApprovedReviews,
  getMenuItems,
  getPublicSiteSettings,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [branches, menuItems, reviews, settings] = await Promise.all([
    getActiveBranches(),
    getMenuItems({ onlyAvailable: true }),
    getApprovedReviews(3),
    getPublicSiteSettings(),
  ]);

  const bestsellers = menuItems.filter((i) => i.is_bestseller).slice(0, 3);
  const popular = menuItems.filter((i) => i.is_popular).slice(0, 6);
  const { homepageContent } = settings;

  return (
    <div>
      {/* B. HERO */}
      <HeroSection homepageContent={homepageContent} />

      {/* C. BESTSELLERS */}
      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
                Guest Favourites
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
                Bestsellers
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
            {bestsellers.map((dish) => (
              <DishCard key={dish.id} item={dish} />
            ))}
          </div>
        </section>
      )}

      {/* D. POPULAR DISHES */}
      {popular.length > 0 && (
        <section className="bg-white/70 px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#314A37]">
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
              {popular.map((dish) => (
                <DishCard key={dish.id} item={dish} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E. OUR LOCATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
              Across Lagos
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
              Our Five Locations
            </h2>
          </div>
          <Link
            href="/branches"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#202020] hover:text-[#F49A36]"
          >
            All Branches
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </section>

      {/* F. OUR PROMISE */}
      <section className="bg-[#314A37] px-4 py-12 text-white sm:px-6 sm:py-16">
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
            <h2 className="mt-1 text-2xl font-extrabold text-[#202020] sm:text-3xl">
              What Guests Are Saying
            </h2>
          </div>
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#202020] hover:text-[#F49A36]"
          >
            Read All Reviews
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-3xl border border-[#EDE2D4] bg-white p-8 text-center">
            <p className="text-sm text-[#777777]">
              Dined with us recently? Share your experience and unlock exclusive
              rewards.
            </p>
            <Link
              href="/payment#review-section"
              className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#F49A36] px-5 text-xs font-bold text-[#202020]"
            >
              Leave a Review
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-3xl border border-[#EDE2D4] bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center gap-0.5 text-[#F49A36]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? "fill-[#F49A36]"
                          : "text-[#E5DCD0]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 line-clamp-4 text-sm text-[#444444]">
                  &ldquo;{review.review_text}&rdquo;
                </p>
                <p className="mt-4 text-xs font-bold text-[#202020]">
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

