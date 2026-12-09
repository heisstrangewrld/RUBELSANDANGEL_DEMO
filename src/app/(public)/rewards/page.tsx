import type { Metadata } from "next";
import Link from "next/link";
import { Gift, ShieldCheck, Star, Ticket } from "lucide-react";
import { getActiveRewardCampaign } from "@/lib/supabase/queries";
import { formatNaira } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "JUSTFUN Rewards",
  description:
    "Share your experience at JUSTFUN and earn exclusive discount vouchers.",
};

export const dynamic = "force-dynamic";

export default async function RewardsPage() {
  const campaign = await getActiveRewardCampaign();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-8 text-white sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914]/15 px-3 py-1 text-xs font-bold text-[#E50914]">
          <Gift className="h-3.5 w-3.5" />
          JUSTFUN Rewards
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          {campaign?.name || "THANK YOU FOR VISITING JUSTFUN!"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1A1]">
          {campaign?.description ||
            "Share your experience after your visit. Once your review is approved by our team, eligible guests receive a unique single-use discount voucher."}
        </p>

        {campaign && (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#151515] p-4">
              <p className="text-xs text-[#A1A1A1]">Reward Value</p>
              <p className="mt-1 text-xl font-extrabold text-[#E50914]">
                {campaign.discount_type === "percentage"
                  ? `${campaign.discount_value}% OFF`
                  : `${formatNaira(campaign.discount_value)} OFF`}
              </p>
            </div>
            <div className="rounded-2xl bg-[#151515] p-4">
              <p className="text-xs text-[#A1A1A1]">Minimum Spend</p>
              <p className="mt-1 text-xl font-extrabold text-white">
                {campaign.minimum_spend > 0
                  ? formatNaira(campaign.minimum_spend)
                  : "No Minimum"}
              </p>
            </div>
            <div className="rounded-2xl bg-[#151515] p-4">
              <p className="text-xs text-[#A1A1A1]">Validity</p>
              <p className="mt-1 text-xl font-extrabold text-white">
                {campaign.expiry_days} Days
              </p>
            </div>
          </div>
        )}

        <div className="mt-7">
          <Link
            href="/payment#review-section"
            className="inline-flex h-12 items-center gap-2 rounded-2xl bg-[#E50914] px-6 text-sm font-extrabold text-white hover:bg-[#F41B26]"
          >
            <Star className="h-4 w-4" />
            Submit a Review to Qualify
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <Star className="h-6 w-6 text-[#E50914]" />
          <h2 className="mt-3 text-base font-bold text-white">
            1. Share Your Experience
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A1]">
            Submit an honest review with your name and phone or email on the
            Pay &amp; Review page.
          </p>
        </div>
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <ShieldCheck className="h-6 w-6 text-[#E50914]" />
          <h2 className="mt-3 text-base font-bold text-white">
            2. Team Moderation
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A1]">
            Our team reviews and approves genuine feedback. Eligible approved
            reviews generate a unique single-use reward code.
          </p>
        </div>
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <Ticket className="h-6 w-6 text-[#E50914]" />
          <h2 className="mt-3 text-base font-bold text-white">
            3. Redeem Once
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1A1]">
            Present your voucher code on your next visit. Staff verify and
            redeem it securely so every code can only be used once.
          </p>
        </div>
      </div>
    </div>
  );
}
