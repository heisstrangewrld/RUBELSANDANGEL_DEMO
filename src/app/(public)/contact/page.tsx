import type { Metadata } from "next";
import Link from "next/link";
import { Dumbbell, Mail, MessageCircle, UtensilsCrossed } from "lucide-react";
import { getPublicSiteSettings } from "@/lib/supabase/queries";
import { normalizeWhatsAppNumber } from "@/lib/whatsapp/order";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with JUSTFUN (Dining & Hospitality) and JUSTFITT (Gym & Wellness).",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();
  const waNum = normalizeWhatsAppNumber(
    settings.whatsappSettings.business_number
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
          Contact &amp; Enquiries
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
          Connect With JUSTFUN &amp; JUSTFITT
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A1A1A1]">
          Reach out for restaurant orders, catering, JUSTFITT memberships, or
          personal training enquiries.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-white">
            JUSTFUN Ordering &amp; Support
          </h2>
          <p className="mt-2 text-sm text-[#A1A1A1]">
            {settings.whatsappSettings.support_contact ||
              "Official customer support contact can be configured in Admin > Settings."}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {waNum ? (
              <a
                href={`https://wa.me/${waNum}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#314A37] px-5 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            ) : (
              <span className="inline-flex items-center rounded-xl bg-amber-950/50 px-3 py-2 text-xs font-semibold text-amber-300">
                WhatsApp business number not yet configured in Admin Settings.
              </span>
            )}
            <Link
              href="/payment#review-section"
              className="inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-5 text-sm font-bold text-white"
            >
              Leave a Review
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
            <Dumbbell className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-white">
            JUSTFITT Gym &amp; Memberships
          </h2>
          <p className="mt-2 text-sm text-[#A1A1A1]">
            Interested in joining JUSTFITT, booking a facility tour, or starting
            personal training? Apply online in under a minute.
          </p>

          {settings.socialLinks.email && (
            <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white">
              <Mail className="h-4 w-4 text-[#E50914]" />
              {settings.socialLinks.email}
            </p>
          )}

          <div className="mt-5">
            <Link
              href="/justfitt#memberships"
              className="inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-5 text-sm font-bold text-white hover:bg-[#F41B26]"
            >
              Apply for Membership
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
