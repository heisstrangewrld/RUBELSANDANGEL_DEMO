import type { Metadata } from "next";
import { BankAccountCard } from "@/components/payments/BankAccountCard";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import {
  getActiveRewardCampaign,
  getPublicSiteSettings,
} from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Pay & Review",
  description:
    "View the official Rubels and Angels company bank account, copy account details, and share your dining experience for exclusive rewards.",
};

export const dynamic = "force-dynamic";

export default async function PaymentPage() {
  const [settings, campaign] = await Promise.all([
    getPublicSiteSettings(),
    getActiveRewardCampaign(),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
          Finished Eating?
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
          Payment &amp; Guest Feedback
        </h1>
        <p className="mt-2 text-sm text-[#A89F94]">
          Make your transfer to our official central company account below, then
          tell us how we did.
        </p>
      </div>

      <BankAccountCard bankDetails={settings.bankDetails} />

      <section id="review-section" className="mt-12 scroll-mt-24">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-[#FFF8EF] sm:text-3xl">
            How was your experience?
          </h2>
          <p className="mt-1.5 text-sm text-[#A89F94]">
            Your feedback helps us serve you better. Share your experience and
            enjoy exclusive rewards from Rubels and Angels.
          </p>
        </div>

        <ReviewForm campaign={campaign} />
      </section>
    </div>
  );
}

