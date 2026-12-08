import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Flame, Sparkles, Star, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DishDetailActions } from "@/components/menu/DishDetailActions";
import { getDishBySlug, getPublicSiteSettings } from "@/lib/supabase/queries";
import { formatNaira } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dish = await getDishBySlug(slug);
  if (!dish) return { title: "Dish Not Found" };
  return {
    title: dish.name,
    description:
      dish.description || `${dish.name} — available at Rubels and Angels.`,
  };
}

export default async function DishDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [dish, settings] = await Promise.all([
    getDishBySlug(slug),
    getPublicSiteSettings(),
  ]);

  if (!dish) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A89F94] hover:text-[#FFF8EF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Menu
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
        {/* Image */}
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] shadow-sm">
          {dish.image_url ? (
            <Image
              src={dish.image_url}
              alt={dish.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-[#242424] to-[#1A1A1A] text-[#F49A36]/70">
              <Utensils className="h-14 w-14 opacity-70" />
              <span className="mt-2 text-xs font-semibold uppercase tracking-wider">
                Official Dish Photo Pending
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {dish.category && (
              <Link href={`/menu/${dish.category.slug}`}>
                <Badge variant="muted">{dish.category.name}</Badge>
              </Link>
            )}
            {dish.is_bestseller && (
              <Badge variant="charcoal">
                <Flame className="h-3 w-3 text-[#F49A36]" />
                Bestseller
              </Badge>
            )}
            {dish.is_popular && (
              <Badge variant="orange">
                <Star className="h-3 w-3" />
                Popular
              </Badge>
            )}
            {dish.is_recommended && (
              <Badge variant="forest">
                <Sparkles className="h-3 w-3" />
                Recommended
              </Badge>
            )}
            <Badge variant={dish.is_available ? "success" : "danger"}>
              {dish.is_available ? "Available" : "Unavailable"}
            </Badge>
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-[#FFF8EF] sm:text-4xl">
              {dish.name}
            </h1>
            <p className="mt-2 text-2xl font-extrabold text-[#F49A36]">
              {formatNaira(dish.price)}
            </p>
          </div>

          {dish.description && (
            <p className="text-sm leading-relaxed text-[#CFC6BA] sm:text-base">
              {dish.description}
            </p>
          )}

          <DishDetailActions
            dish={dish}
            whatsappSettings={settings.whatsappSettings}
          />
        </div>
      </div>
    </div>
  );
}

