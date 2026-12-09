import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquareQuote, Star } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { getApprovedReviews } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Guest Reviews",
  description: "Read verified customer reviews from JUSTFUN & JUSTFITT guests.",
};

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews(36);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
            Guest Stories
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            Customer Reviews
          </h1>
          <p className="mt-2 text-sm text-[#A1A1A1]">
            Only moderated, approved guest reviews appear here.
          </p>
        </div>

        <Link
          href="/payment#review-section"
          className="inline-flex h-11 items-center justify-center rounded-2xl bg-[#E50914] px-5 text-sm font-bold text-white hover:bg-[#F41B26]"
        >
          Share Your Experience
        </Link>
      </div>

      {reviews.length === 0 ? (
        <EmptyState
          icon={<MessageSquareQuote className="h-6 w-6" />}
          title="No approved reviews yet"
          description="Be the first to share your experience at JUSTFUN."
          action={
            <Link
              href="/payment#review-section"
              className="rounded-xl bg-[#E50914] px-4 py-2 text-xs font-bold text-white"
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
              className="flex flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#E50914]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "fill-[#E50914] text-[#E50914]"
                            : "text-[#2A2A2A]"
                        }`}
                      />
                    ))}
                  </div>
                  {review.is_featured && <Badge variant="red">Featured</Badge>}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#D4D4D4]">
                  &ldquo;{review.review_text}&rdquo;
                </p>

                {review.admin_reply && (
                  <div className="mt-4 rounded-2xl bg-[#151515] p-3 text-xs text-[#A1A1A1]">
                    <p className="font-bold text-white">
                      Response from JUSTFUN:
                    </p>
                    <p className="mt-0.5">{review.admin_reply}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#2A2A2A] pt-3 text-xs text-[#A1A1A1]">
                <span className="font-bold text-white">
                  {review.customer_name}
                </span>
                <span>{formatDate(review.created_at)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
