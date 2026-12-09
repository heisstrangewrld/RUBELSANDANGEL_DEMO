import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { getActiveCategories, getMenuItems } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the JUSTFUN menu — Bestsellers, Popular Dishes, Recommended Meals, and all categories. Order online or via WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const [categories, items] = await Promise.all([
    getActiveCategories(),
    getMenuItems(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
          JUSTFUN Dining
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
          Our Menu
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A1A1A1]">
          Add your favourite dishes to your order and checkout online or via
          WhatsApp.
        </p>
      </div>

      <MenuBrowser items={items} categories={categories} />
    </div>
  );
}
