"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Flame, Star, Sparkles, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useCart } from "@/components/providers/AppProviders";
import { formatNaira } from "@/lib/utils/format";
import type { MenuItem } from "@/types/database";

export function DishCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E50914]/60 hover:shadow-lg">
      <Link
        href={`/dish/${item.slug}`}
        className="relative block aspect-4/3 w-full overflow-hidden bg-[#151515]"
      >
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-[#1E1E1E] to-[#151515] text-[#E50914]/70">
            <Utensils className="h-10 w-10 opacity-70" />
            <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-75">
              Photo Coming Soon
            </span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {item.is_bestseller && (
            <Badge variant="charcoal">
              <Flame className="h-3 w-3 text-[#E50914]" />
              Bestseller
            </Badge>
          )}
          {item.is_popular && !item.is_bestseller && (
            <Badge variant="red">
              <Star className="h-3 w-3" />
              Popular
            </Badge>
          )}
          {item.is_recommended && !item.is_bestseller && !item.is_popular && (
            <Badge variant="forest">
              <Sparkles className="h-3 w-3" />
              Recommended
            </Badge>
          )}
        </div>

        {!item.is_available && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#202020]/60 backdrop-blur-[1px]">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#202020]">
              Currently Unavailable
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {item.category && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
              {item.category.name}
            </p>
          )}
          <Link href={`/dish/${item.slug}`}>
            <h3 className="mt-1 line-clamp-1 text-base font-bold text-white group-hover:text-[#E50914]">
              {item.name}
            </h3>
          </Link>
          {item.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A1A1A1]">
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 pt-2">
          <span className="text-lg font-extrabold text-white">
            {formatNaira(item.price)}
          </span>

          <button
            type="button"
            disabled={!item.is_available}
            onClick={() => addItem(item, 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#E50914] px-3 text-xs font-bold text-white transition hover:bg-[#F41B26] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

