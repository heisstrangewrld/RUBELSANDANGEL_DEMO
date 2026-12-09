"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dumbbell,
  Home,
  ShoppingBag,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { useCart } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen } = useCart();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#2A2A2A] bg-[#090909]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold tracking-wider",
            pathname === "/" ? "text-[#E50914]" : "text-[#A1A1A1]"
          )}
        >
          <Home className="h-5 w-5" />
          <span>HOME</span>
        </Link>

        <Link
          href="/menu"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold tracking-wider",
            pathname.startsWith("/menu") || pathname.startsWith("/dish")
              ? "text-[#E50914]"
              : "text-[#A1A1A1]"
          )}
        >
          <UtensilsCrossed className="h-5 w-5" />
          <span>MENU</span>
        </Link>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="relative -mt-4 flex flex-col items-center justify-center"
          aria-label="Open Order"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E50914] text-white shadow-md ring-4 ring-[#090909]">
            <ShoppingBag className="h-5 w-5" />
          </span>
          {totalCount > 0 && (
            <span className="absolute -top-1 right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#090909]">
              {totalCount}
            </span>
          )}
          <span
            className={cn(
              "mt-0.5 text-[10px] font-extrabold tracking-wider",
              pathname.startsWith("/order") ? "text-[#E50914]" : "text-white"
            )}
          >
            ORDER
          </span>
        </button>

        <Link
          href="/justfitt"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold tracking-wider",
            pathname.startsWith("/justfitt")
              ? "text-[#E50914]"
              : "text-[#A1A1A1]"
          )}
        >
          <Dumbbell className="h-5 w-5" />
          <span>JUSTFITT</span>
        </Link>

        <Link
          href="/profile"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold tracking-wider",
            pathname.startsWith("/profile")
              ? "text-[#E50914]"
              : "text-[#A1A1A1]"
          )}
        >
          <User className="h-5 w-5" />
          <span>PROFILE</span>
        </Link>
      </div>
    </nav>
  );
}
