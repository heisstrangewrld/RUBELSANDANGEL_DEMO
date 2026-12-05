import crypto from "crypto";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { RewardCampaign, RewardVoucher } from "@/types/database";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateVoucherCode(): string {
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `ANGEL-${suffix}`;
}

export async function issueRewardForApprovedReview(
  reviewId: string
): Promise<{ voucher: RewardVoucher | null; reason?: string }> {
  const adminDb = createAdminSupabaseClient();

  // 1. Check if voucher already exists for this review (anti-abuse)
  const { data: existingForReview } = await adminDb
    .from("reward_vouchers")
    .select("*")
    .eq("review_id", reviewId)
    .maybeSingle();

  if (existingForReview) {
    return {
      voucher: existingForReview as RewardVoucher,
      reason: "Voucher already issued for this review.",
    };
  }

  // 2. Fetch the review
  const { data: review, error: reviewErr } = await adminDb
    .from("reviews")
    .select("*")
    .eq("id", reviewId)
    .single();

  if (reviewErr || !review) {
    return { voucher: null, reason: "Review not found." };
  }

  if (review.status !== "approved") {
    return { voucher: null, reason: "Review must be approved first." };
  }

  // Require at least phone or email to track per-customer limits
  if (!review.customer_phone && !review.customer_email) {
    return {
      voucher: null,
      reason:
        "Customer did not provide a phone number or email for reward delivery.",
    };
  }

  // 3. Fetch active campaign
  const { data: campaignData } = await adminDb
    .from("reward_campaigns")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!campaignData) {
    return { voucher: null, reason: "No active reward campaign." };
  }

  const campaign = campaignData as RewardCampaign;

  // 4. Check rating eligibility
  if (review.rating < campaign.min_rating_required) {
    return {
      voucher: null,
      reason: `Rating below campaign minimum (${campaign.min_rating_required}).`,
    };
  }

  // 5. Check branch eligibility
  if (
    campaign.eligible_branch_ids &&
    campaign.eligible_branch_ids.length > 0 &&
    review.branch_id &&
    !campaign.eligible_branch_ids.includes(review.branch_id)
  ) {
    return {
      voucher: null,
      reason: "Branch is not eligible for the current campaign.",
    };
  }

  // 6. Check max campaign redemptions/issuances
  if (campaign.max_redemptions !== null) {
    const { count } = await adminDb
      .from("reward_vouchers")
      .select("id", { count: "exact", head: true })
      .eq("campaign_id", campaign.id);

    if ((count ?? 0) >= campaign.max_redemptions) {
      return {
        voucher: null,
        reason: "Campaign maximum voucher limit reached.",
      };
    }
  }

  // 7. Check per-customer limit (anti-abuse)
  if (review.customer_phone) {
    const { count } = await adminDb
      .from("reward_vouchers")
      .select("id", { count: "exact", head: true })
      .eq("campaign_id", campaign.id)
      .eq("customer_phone", review.customer_phone);

    if ((count ?? 0) >= campaign.max_per_customer) {
      return {
        voucher: null,
        reason: "Customer has reached the reward limit for this campaign.",
      };
    }
  } else if (review.customer_email) {
    const { count } = await adminDb
      .from("reward_vouchers")
      .select("id", { count: "exact", head: true })
      .eq("campaign_id", campaign.id)
      .eq("customer_email", review.customer_email);

    if ((count ?? 0) >= campaign.max_per_customer) {
      return {
        voucher: null,
        reason: "Customer has reached the reward limit for this campaign.",
      };
    }
  }

  // 8. Generate unique code & insert
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + campaign.expiry_days);

  let code = generateVoucherCode();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: clash } = await adminDb
      .from("reward_vouchers")
      .select("id")
      .eq("code", code)
      .maybeSingle();
    if (!clash) break;
    code = generateVoucherCode();
  }

  const { data: created, error: insertErr } = await adminDb
    .from("reward_vouchers")
    .insert({
      code,
      review_id: review.id,
      campaign_id: campaign.id,
      customer_phone: review.customer_phone,
      customer_email: review.customer_email,
      discount_type: campaign.discount_type,
      discount_value: campaign.discount_value,
      minimum_spend: campaign.minimum_spend,
      expires_at: expiresAt.toISOString(),
      status: "active",
    })
    .select("*")
    .single();

  if (insertErr || !created) {
    return {
      voucher: null,
      reason: insertErr?.message || "Failed to create voucher.",
    };
  }

  return { voucher: created as RewardVoucher };
}

