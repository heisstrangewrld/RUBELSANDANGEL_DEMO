import type { Metadata } from "next";
import Link from "next/link";
import { Gift, ShieldCheck, Star, Ticket } from "lucide-react";
import { getActiveRewardCampaign } from "@/lib/supabase/queries";
import { formatNaira } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Discount Rewards",
  description:
    "Thank you for dining with us! Share your experience at Rubels and Angels and earn exclusive discount vouchers.",
};

export const dynamic = "force-dynamic";

export default async function RewardsPage() {
  const campaign = await getActiveRewardCampaign();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-8 text-[#FFF8EF] sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F49A36]/20 px-3 py-1 text-xs font-bold text-[#F49A36]">
          <Gift className="h-3.5 w-3.5" />
          Rubels &amp; Angels Rewards
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          {campaign?.name || "THANK YOU FOR DINING WITH US!"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CFC6BA]">
          {campaign?.description ||
            "Share your dining experience after your meal. Once your review is approved by our team, eligible guests receive a unique single-use discount voucher."}
        </p>

        {campaign && (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-[#CFC6BA]">Reward Value</p>
              <p className="mt-1 text-xl font-extrabold text-[#F49A36]">
                {campaign.discount_type === "percentage"
                  ? `${campaign.discount_value}% OFF`
                  : `${formatNaira(campaign.discount_value)} OFF`}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-[#CFC6BA]">Minimum Spend</p>
              <p className="mt-1 text-xl font-extrabold text-white">
                {campaign.minimum_spend > 0
                  ? formatNaira(campaign.minimum_spend)
                  : "No Minimum"}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-[#CFC6BA]">Validity</p>
              <p className="mt-1 text-xl font-extrabold text-white">
                {campaign.expiry_days} Days
              </p>
            </div>
          </div>
        )}

        <div className="mt-7">
          <Link
            href="/payment#review-section"
            className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#F49A36] px-6 text-sm font-extrabold text-[#202020] hover:bg-[#e58a24]"
          >
            <Star className="h-4 w-4" />
            Submit a Review to Qualify
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6">
          <Star className="h-6 w-6 text-[#F49A36]" />
          <h2 className="mt-3 text-base font-bold text-[#FFF8EF]">
            1. Share Your Experience
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A89F94]">
            Submit an honest review with your name, branch visited, and phone or
            email on the Pay &amp; Review page.
          </p>
        </div>
        <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
          <h2 className="mt-3 text-base font-bold text-[#FFF8EF]">
            2. Team Moderation
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A89F94]">
            Our team reviews and approves genuine feedback. Eligible approved
            reviews automatically generate a unique{" "}
            <code className="font-mono font-bold text-[#F49A36]">ANGEL-XXXXXX</code> code.
          </p>
        </div>
        <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6">
          <Ticket className="h-6 w-6 text-[#F49A36]" />
          <h2 className="mt-3 text-base font-bold text-[#FFF8EF]">
            3. Redeem Once In-Store
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A89F94]">
            Present your voucher code on your next visit. Staff verify and
            redeem it securely so every code can only be used once.
          </p>
        </div>
      </div>
    </div>
  );
}

