"use client";

import React, { useState } from "react";
import { Check, EyeOff, Star, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/AppProviders";
import { formatDate } from "@/lib/utils/format";
import type { Review, ReviewStatus } from "@/types/database";

export function ReviewModerationManager({
  initialReviews,
}: {
  initialReviews: Review[];
}) {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [filter, setFilter] = useState<"all" | ReviewStatus>("all");
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const moderate = async (
    id: string,
    payload: { status?: ReviewStatus; is_featured?: boolean; admin_reply?: string }
  ) => {
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Moderation failed");

      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, ...data.review } : r))
      );

      if (data.reward?.voucher?.code) {
        showToast({
          title: "Review approved & reward issued",
          description: `Voucher ${data.reward.voucher.code} created for customer.`,
          variant: "success",
        });
      } else {
        showToast({
          title: "Review updated",
          description: data.reward?.reason,
          variant: "success",
        });
      }
    } catch (err) {
      showToast({
        title: "Moderation error",
        description: err instanceof Error ? err.message : "Failed",
        variant: "error",
      });
    }
  };

  const filtered = reviews.filter((r) =>
    filter === "all" ? true : r.status === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
            Review Moderation
          </h1>
          <p className="mt-1 text-sm text-[#777777]">
            Approving a qualifying review automatically issues a unique{" "}
            <code className="font-mono text-xs font-bold">ANGEL-XXXXXX</code>{" "}
            voucher.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "pending", "approved", "rejected", "hidden"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold capitalize ${
                  filter === st
                    ? "bg-[#202020] text-white"
                    : "border border-[#EDE2D4] bg-white text-[#555555]"
                }`}
              >
                {st}
              </button>
            )
          )}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((rev) => (
          <div
            key={rev.id}
            className="rounded-3xl border border-[#EDE2D4] bg-white p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-[#202020]">
                    {rev.customer_name}
                  </span>
                  <Badge
                    variant={
                      rev.status === "approved"
                        ? "success"
                        : rev.status === "pending"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {rev.status}
                  </Badge>
                  {rev.is_featured && <Badge variant="orange">Featured</Badge>}
                </div>
                <p className="mt-0.5 text-xs text-[#777777]">
                  {rev.branch?.name ?? "Branch"} · {formatDate(rev.created_at)}
                  {rev.customer_phone ? ` · ${rev.customer_phone}` : ""}
                  {rev.customer_email ? ` · ${rev.customer_email}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[#F49A36]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < rev.rating ? "fill-[#F49A36]" : "text-[#E5DCD0]"
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-3 text-sm text-[#333333]">{rev.review_text}</p>

            {/* Reply Input */}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={replyDrafts[rev.id] ?? rev.admin_reply ?? ""}
                onChange={(e) =>
                  setReplyDrafts((prev) => ({
                    ...prev,
                    [rev.id]: e.target.value,
                  }))
                }
                placeholder="Optional public reply from Rubels & Angels..."
                className="h-9 flex-1 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-xs"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  moderate(rev.id, {
                    admin_reply: replyDrafts[rev.id] ?? rev.admin_reply ?? "",
                  })
                }
              >
                Save Reply
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="forest"
                onClick={() => moderate(rev.id, { status: "approved" })}
              >
                <Check className="h-3.5 w-3.5" />
                Approve
              </Button>
              <Button
                type="button"
                size="sm"
                variant="danger"
                onClick={() => moderate(rev.id, { status: "rejected" })}
              >
                <X className="h-3.5 w-3.5" />
                Reject
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => moderate(rev.id, { status: "hidden" })}
              >
                <EyeOff className="h-3.5 w-3.5" />
                Hide
              </Button>
              <Button
                type="button"
                size="sm"
                variant="primary"
                onClick={() =>
                  moderate(rev.id, { is_featured: !rev.is_featured })
                }
              >
                <Star className="h-3.5 w-3.5" />
                {rev.is_featured ? "Unfeature" : "Feature"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

