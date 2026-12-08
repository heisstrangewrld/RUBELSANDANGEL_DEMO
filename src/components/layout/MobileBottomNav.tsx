"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, ShoppingBag, CreditCard, MapPin } from "lucide-react";
import { useCart } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen } = useCart();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#2E2A25] bg-[#141414]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            pathname === "/" ? "text-[#F49A36]" : "text-[#A89F94]"
          )}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/menu"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            pathname.startsWith("/menu") || pathname.startsWith("/dish")
              ? "text-[#F49A36]"
              : "text-[#A89F94]"
          )}
        >
          <UtensilsCrossed className="h-5 w-5" />
          <span>Menu</span>
        </Link>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="relative -mt-4 flex flex-col items-center justify-center"
          aria-label="Open Order Bag"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F49A36] text-[#111111] shadow-md ring-4 ring-[#111111]">
            <ShoppingBag className="h-5 w-5" />
          </span>
          {totalCount > 0 && (
            <span className="absolute -top-1 right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFF8EF] px-1 text-[10px] font-bold text-[#111111]">
              {totalCount}
            </span>
          )}
          <span className="mt-0.5 text-[10px] font-bold text-[#FFF8EF]">
            Order
          </span>
        </button>

        <Link
          href="/payment"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            pathname.startsWith("/payment") ? "text-[#F49A36]" : "text-[#A89F94]"
          )}
        >
          <CreditCard className="h-5 w-5" />
          <span>Pay</span>
        </Link>

        <Link
          href="/branches"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold",
            pathname.startsWith("/branches") ? "text-[#F49A36]" : "text-[#A89F94]"
          )}
        >
          <MapPin className="h-5 w-5" />
          <span>Branches</span>
        </Link>
      </div>
    </nav>
  );
}

