"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useCart } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/menu", label: "MENU" },
  { href: "/order", label: "ORDER" },
  { href: "/justfitt", label: "JUSTFITT" },
  { href: "/profile", label: "PROFILE" },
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
    <header className="sticky top-0 z-40 border-b border-[#2A2A2A] bg-[#090909]/95 backdrop-blur-md">
      {announcement && announcement.trim().length > 0 && (
        <div className="bg-[#E50914] px-4 py-1.5 text-center text-xs font-bold text-white">
          {announcement}
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="JUSTFUN Home">
          <BrandLogo brand="JUSTFUN" size="sm" />
        </Link>

        {/* Desktop Nav: HOME | MENU | ORDER | JUSTFITT | PROFILE */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main Navigation"
        >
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
                  "rounded-xl px-3.5 py-2 text-xs font-extrabold tracking-wider transition-colors",
                  active
                    ? "bg-[#E50914]/15 text-[#E50914]"
                    : "text-[#A1A1A1] hover:bg-[#1E1E1E] hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative inline-flex h-10 items-center gap-2 rounded-2xl bg-[#E50914] px-4 text-xs font-extrabold tracking-wider text-white shadow-xs transition hover:bg-[#F41B26] cursor-pointer"
            aria-label="Open order bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>ORDER NOW</span>
            {totalCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#090909] px-1.5 text-[11px] font-bold text-white">
                {totalCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#151515] text-white lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="border-t border-[#2A2A2A] bg-[#151515] px-4 py-4 lg:hidden">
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
                    "rounded-xl px-3.5 py-2.5 text-xs font-extrabold tracking-wider",
                    active
                      ? "bg-[#E50914]/15 text-[#E50914]"
                      : "bg-[#1E1E1E] text-[#A1A1A1]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-[#1E1E1E] px-3.5 py-2.5 text-xs font-extrabold tracking-wider text-[#A1A1A1]"
            >
              ABOUT
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
