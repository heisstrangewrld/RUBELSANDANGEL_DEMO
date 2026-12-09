"use client";

import React, { useState } from "react";
import { CheckCircle2, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";
import type { RewardCampaign } from "@/types/database";

export function ReviewForm({
  campaign,
}: {
  campaign: RewardCampaign | null;
}) {
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          rating,
          review_text: reviewText,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit your review.");
      }
      setSubmitted(true);
      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
      setReviewText("");
      showToast({
        title: "Thank you for your review!",
        description: "Your feedback has been submitted for moderation.",
        variant: "success",
      });
    } catch (err) {
      showToast({
        title: "Could not submit review",
        description:
          err instanceof Error ? err.message : "Please check your inputs.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-800/60 bg-emerald-950/40 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h3 className="mt-4 text-2xl font-extrabold text-white">
          Thank You for Visiting JUSTFUN!
        </h3>
        <p className="mt-2 text-sm text-[#A1A1A1]">
          Your review has been received and is pending moderation by our team.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Submit Another Review
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6 shadow-2xs sm:p-8">
      {campaign && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#151515] p-4 ring-1 ring-[#E50914]/30">
          <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#E50914]" />
          <div className="text-xs leading-relaxed text-[#A1A1A1]">
            <p className="font-extrabold uppercase tracking-wide text-white">
              {campaign.name}
            </p>
            <p className="mt-0.5">
              Leave a review with your phone number or email. Once approved by
              our team, you&apos;ll qualify for{" "}
              <strong className="text-[#E50914]">
                {campaign.discount_type === "percentage"
                  ? `${campaign.discount_value}% off`
                  : `₦${campaign.discount_value} off`}
              </strong>{" "}
              your next qualifying visit.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label
            htmlFor="review-name"
            className="mb-1.5 block text-xs font-bold text-white"
          >
            Your Name *
          </label>
          <input
            id="review-name"
            type="text"
            required
            minLength={2}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="review-phone"
              className="mb-1.5 block text-xs font-bold text-white"
            >
              Phone Number (Optional — for reward voucher)
            </label>
            <input
              id="review-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="e.g. 08012345678"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="review-email"
              className="mb-1.5 block text-xs font-bold text-white"
            >
              Email Address (Optional)
            </label>
            <input
              id="review-email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] px-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-white">
            Star Rating *
          </span>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                onClick={() => setRating(star)}
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-2xl border transition",
                  rating >= star
                    ? "border-[#E50914] bg-[#E50914]/15 text-[#E50914]"
                    : "border-[#2A2A2A] bg-[#151515] text-[#555555]"
                )}
              >
                <Star
                  className={cn(
                    "h-5 w-5",
                    rating >= star ? "fill-[#E50914]" : ""
                  )}
                />
              </button>
            ))}
            <span className="ml-2 text-xs font-bold text-[#A1A1A1]">
              {rating} / 5
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="review-text"
            className="mb-1.5 block text-xs font-bold text-white"
          >
            Your Experience *
          </label>
          <textarea
            id="review-text"
            required
            minLength={10}
            rows={4}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Tell us about the food, gym, service, or atmosphere..."
            className="w-full rounded-2xl border border-[#2A2A2A] bg-[#151515] p-4 text-sm text-white placeholder:text-[#666666] focus:border-[#E50914] focus:outline-none"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={submitting}
          className="w-full sm:w-auto"
        >
          Submit Review
        </Button>
      </form>
    </div>
  );
}
