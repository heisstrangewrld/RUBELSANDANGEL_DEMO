import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquareQuote, Star } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { getApprovedReviews } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read verified customer reviews from Rubels and Angels guests across Lagos.",
};

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews(36);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
            Guest Stories
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
            Customer Reviews
          </h1>
          <p className="mt-2 text-sm text-[#A89F94]">
            Only moderated, approved guest reviews appear here.
          </p>
        </div>

        <Link
          href="/payment#review-section"
          className="inline-flex h-11 items-center justify-center rounded-2xl bg-[#F49A36] px-5 text-sm font-bold text-[#111111] hover:bg-[#e58a24]"
        >
          Share Your Experience
        </Link>
      </div>

      {reviews.length === 0 ? (
        <EmptyState
          icon={<MessageSquareQuote className="h-6 w-6" />}
          title="No approved reviews yet"
          description="Be the first to share your dining experience at Rubels and Angels."
          action={
            <Link
              href="/payment#review-section"
              className="rounded-xl bg-[#F49A36] px-4 py-2 text-xs font-bold text-[#202020]"
            >
              Write a Review
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#F49A36]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "fill-[#F49A36] text-[#F49A36]"
                            : "text-[#3A352F]"
                        }`}
                      />
                    ))}
                  </div>
                  {review.is_featured && (
                    <Badge variant="orange">Featured</Badge>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#CFC6BA]">
                  &ldquo;{review.review_text}&rdquo;
                </p>

                {review.admin_reply && (
                  <div className="mt-4 rounded-2xl bg-[#242424] p-3 text-xs text-[#CFC6BA]">
                    <p className="font-bold text-[#FFF8EF]">
                      Response from Rubels &amp; Angels:
                    </p>
                    <p className="mt-0.5">{review.admin_reply}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#2E2A25] pt-3 text-xs text-[#A89F94]">
                <span className="font-bold text-[#FFF8EF]">
                  {review.customer_name}
                </span>
                <span>
                  {review.branch?.name ? `${review.branch.name} • ` : ""}
                  {formatDate(review.created_at)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

