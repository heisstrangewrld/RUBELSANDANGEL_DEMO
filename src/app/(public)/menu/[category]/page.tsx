import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { getActiveCategories, getMenuItems } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categories = await getActiveCategories();
  const current = categories.find((c) => c.slug === category);
  return {
    title: current ? `${current.name} Menu` : "Menu Category",
    description:
      current?.description ||
      "Browse dishes in this category at Rubels and Angels.",
  };
}

export default async function CategoryMenuPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const [categories, items] = await Promise.all([
    getActiveCategories(),
    getMenuItems(),
  ]);

  const currentCategory = categories.find((c) => c.slug === category);
  if (!currentCategory) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A89F94] hover:text-[#FFF8EF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Full Menu
      </Link>

      <div className="mb-8 mt-4">
        <h1 className="text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
          {currentCategory.name}
        </h1>
        {currentCategory.description && (
          <p className="mt-2 max-w-2xl text-sm text-[#A89F94]">
            {currentCategory.description}
          </p>
        )}
      </div>

      <MenuBrowser
        items={items}
        categories={categories}
        activeCategorySlug={currentCategory.slug}
      />
    </div>
  );
}

