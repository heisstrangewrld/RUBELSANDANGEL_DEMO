"use client";

import React, { useState } from "react";
import { CheckCircle2, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBranch, useToast } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";
import type { RewardCampaign } from "@/types/database";

export function ReviewForm({
  campaign,
}: {
  campaign: RewardCampaign | null;
}) {
  const { branches, selectedBranch } = useBranch();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [branchId, setBranchId] = useState(selectedBranch?.id ?? "");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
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
          branch_id: branchId || selectedBranch?.id,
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
        description:
          "Your feedback has been submitted for moderation.",
        variant: "success",
      });
    } catch (err) {
      showToast({
        title: "Could not submit review",
        description: err instanceof Error ? err.message : "Please check your inputs.",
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
        <h3 className="mt-4 text-2xl font-extrabold text-[#FFF8EF]">
          Thank You for Dining With Us!
        </h3>
        <p className="mt-2 text-sm text-[#CFC6BA]">
          Your review has been received and is pending moderation by our team.
          Once approved, eligible reviews automatically receive a unique{" "}
          <span className="font-mono font-bold text-[#F49A36]">ANGEL-XXXXXX</span> discount
          voucher.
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
    <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6 shadow-2xs sm:p-8">
      {campaign && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#242424] p-4 ring-1 ring-[#F49A36]/30">
          <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#F49A36]" />
          <div className="text-xs leading-relaxed text-[#CFC6BA]">
            <p className="font-extrabold uppercase tracking-wide text-[#FFF8EF]">
              {campaign.name}
            </p>
            <p className="mt-0.5">
              Leave a review with your phone number or email. Once approved by
              our team, you&apos;ll qualify for{" "}
              <strong className="text-[#F49A36]">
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
        {/* Honeypot anti-spam */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="review-name"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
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
              placeholder="e.g. Chinedu Okafor"
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="review-branch"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
            >
              Branch Visited *
            </label>
            <select
              id="review-branch"
              value={branchId || selectedBranch?.id || ""}
              onChange={(e) => setBranchId(e.target.value)}
              required
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] focus:border-[#F49A36] focus:outline-none"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="review-phone"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
            >
              Phone Number (Optional — for reward voucher)
            </label>
            <input
              id="review-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="e.g. 08012345678"
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="review-email"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
            >
              Email Address (Optional)
            </label>
            <input
              id="review-email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
            />
          </div>
        </div>

        {/* Star Rating */}
        <div>
          <span className="mb-2 block text-xs font-bold text-[#FFF8EF]">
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
                    ? "border-[#F49A36] bg-[#F49A36]/15 text-[#F49A36]"
                    : "border-[#33302B] bg-[#242424] text-[#555555]"
                )}
              >
                <Star
                  className={cn(
                    "h-5 w-5",
                    rating >= star ? "fill-[#F49A36]" : ""
                  )}
                />
              </button>
            ))}
            <span className="ml-2 text-xs font-bold text-[#A89F94]">
              {rating} / 5
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="review-text"
            className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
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
            placeholder="Tell us about the food, service, or ambiance..."
            className="w-full rounded-2xl border border-[#33302B] bg-[#242424] p-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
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

