"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  CreditCard,
  Gift,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  QrCode,
  Receipt,
  Settings,
  Tags,
  Users,
  UtensilsCrossed,
  X,
  ExternalLink,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";
import type { Profile } from "@/types/database";

const adminNav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/menu", label: "Menu Items", icon: UtensilsCrossed },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/branches", label: "Branches", icon: Building2 },
  { href: "/admin/orders", label: "Payments & Orders", icon: Receipt },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
  { href: "/admin/rewards", label: "Rewards & Vouchers", icon: Gift },
  { href: "/admin/qr-codes", label: "QR Codes", icon: QrCode },
  { href: "/admin/promotions", label: "Promotions", icon: Megaphone },
  { href: "/admin/settings", label: "Site & Bank Settings", icon: Settings },
  { href: "/admin/users", label: "Admin Users", icon: Users },
];

export function AdminShell({
  profile,
  children,
}: {
  profile: Profile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#202020] text-[#FFF8EF]">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <BrandLogo brand="JUSTFUN" size="sm" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-[#CFC6BA] hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {adminNav.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                active
                  ? "bg-[#F49A36] text-[#202020]"
                  : "text-[#CFC6BA] hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-xl bg-white/5 px-3 py-2.5">
          <p className="truncate text-xs font-bold text-white">
            {profile.full_name}
          </p>
          <p className="truncate text-[11px] text-[#F49A36] uppercase">
            {profile.role.replace("_", " ")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-red-500/20 px-3 text-xs font-semibold text-red-200 hover:bg-red-500/30"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F3EC]">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EDE2D4] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#EDE2D4] p-2 text-[#202020] lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold text-[#202020]">
              JUSTFUN &amp; JUSTFITT Admin
            </span>
          </div>

          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8EF] px-3 py-1.5 text-xs font-semibold text-[#202020] ring-1 ring-[#EDE2D4]"
          >
            <CreditCard className="h-3.5 w-3.5 text-[#F49A36]" />
            Bank &amp; WhatsApp Settings
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

