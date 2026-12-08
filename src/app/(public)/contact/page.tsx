import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { getActiveBranches, getPublicSiteSettings } from "@/lib/supabase/queries";
import { normalizeWhatsAppNumber } from "@/lib/whatsapp/order";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Rubels and Angels across our five Lagos branches.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [branches, settings] = await Promise.all([
    getActiveBranches(),
    getPublicSiteSettings(),
  ]);
  const waNum = normalizeWhatsAppNumber(
    settings.whatsappSettings.business_number
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
          Contact &amp; Support
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
          We&apos;d Love to Hear From You
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A89F94]">
          Reach out to any of our five Lagos branches, send a WhatsApp order,
          or share feedback about your visit.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6">
          <h2 className="text-lg font-extrabold text-[#FFF8EF]">
            Central Ordering &amp; Support
          </h2>
          <p className="mt-2 text-sm text-[#CFC6BA]">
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
              className="inline-flex h-11 items-center rounded-2xl bg-[#F49A36] px-5 text-sm font-bold text-[#111111]"
            >
              Leave a Review
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-6">
          <h2 className="text-lg font-extrabold text-[#FFF8EF]">
            Branch Directory
          </h2>
          <div className="mt-4 space-y-3">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="rounded-2xl border border-[#33302B] bg-[#242424] p-3.5 text-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#FFF8EF]">
                    {branch.name}
                  </span>
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="text-xs font-bold text-[#F49A36]"
                  >
                    Details →
                  </Link>
                </div>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-[#A89F94]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F49A36]" />
                  {branch.address}
                </p>
                {branch.phone &&
                  !branch.phone.toLowerCase().includes("pending") && (
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#FFF8EF]">
                      <Phone className="h-3.5 w-3.5 text-emerald-400" />
                      {branch.phone}
                    </p>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

