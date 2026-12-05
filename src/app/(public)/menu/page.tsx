import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { getActiveCategories, getMenuItems } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Rubels and Angels menu — Bestsellers, Popular Dishes, Recommended Meals, and all categories. Order directly via WhatsApp.",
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
        <p className="text-xs font-bold uppercase tracking-widest text-[#F49A36]">
          Rubels and Angels
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#202020] sm:text-4xl">
          Our Menu
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#777777]">
          All five Lagos branches share the same menu and prices. Add your
          favourite dishes and send your order directly on WhatsApp.
        </p>
      </div>

      <MenuBrowser items={items} categories={categories} />
    </div>
  );
}

