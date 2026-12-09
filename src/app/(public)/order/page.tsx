import type { Metadata } from "next";
import { OrderCheckout } from "@/components/menu/OrderCheckout";
import { getPublicSiteSettings } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Order & Checkout",
  description:
    "Review your JUSTFUN restaurant cart and confirm your order online or via WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function OrderPage() {
  const settings = await getPublicSiteSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
          JUSTFUN Dining
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
          Order &amp; Checkout
        </h1>
        <p className="mt-2 text-sm text-[#A1A1A1]">
          Confirm your order online or send it directly to JUSTFUN via WhatsApp.
        </p>
      </div>

      <OrderCheckout whatsappSettings={settings.whatsappSettings} />
    </div>
  );
}

