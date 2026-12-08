"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BranchSelector } from "@/components/layout/BranchSelector";
import { useCart } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/branches", label: "Branches" },
  { href: "/about", label: "About" },
  { href: "/payment", label: "Pay & Review" },
  { href: "/contact", label: "Contact" },
];

export function PublicHeader({
  announcement,
}: {
  announcement?: string;
}) {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E2A25] bg-[#111111]/95 backdrop-blur-md">
      {announcement && announcement.trim().length > 0 && (
        <div className="bg-[#F49A36] px-4 py-1.5 text-center text-xs font-bold text-[#111111]">
          {announcement}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Rubels and Angels Home">
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#F49A36]/15 text-[#F49A36]"
                    : "text-[#CFC6BA] hover:bg-[#1E1E1E] hover:text-[#FFF8EF]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <BranchSelector compact />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative inline-flex h-10 items-center gap-2 rounded-2xl bg-[#F49A36] px-3.5 text-xs font-bold text-[#202020] shadow-xs transition hover:bg-[#e58a24] sm:px-4 sm:text-sm"
            aria-label="Open WhatsApp order bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden xs:inline sm:inline">Order Now</span>
            {totalCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#202020] px-1.5 text-[11px] font-bold text-[#FFF8EF]">
                {totalCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#33302B] bg-[#1E1E1E] text-[#FFF8EF] lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="border-t border-[#2E2A25] bg-[#181818] px-4 py-4 lg:hidden">
          <div className="mb-3">
            <BranchSelector className="w-full" />
          </div>
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold",
                    active
                      ? "bg-[#F49A36]/15 text-[#F49A36]"
                      : "bg-[#242424] text-[#CFC6BA]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/welcome"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-[#F49A36] px-3.5 py-2.5 text-sm font-bold text-[#111111]"
            >
              QR Welcome
            </Link>
            <Link
              href="/rewards"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-[#314A37]/30 px-3.5 py-2.5 text-sm font-semibold text-emerald-300"
            >
              Rewards
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

