import Link from "next/link";
import {
  Gift,
  MessageSquare,
  QrCode,
  TicketCheck,
  UtensilsCrossed,
} from "lucide-react";
import { getAdminDashboardClient } from "@/lib/supabase/auth-guard";
import { formatDate } from "@/lib/utils/format";
import type { AdminActivityLog } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const db = await getAdminDashboardClient();

  const [
    totalDishesRes,
    availableDishesRes,
    unavailableDishesRes,
    totalReviewsRes,
    pendingReviewsRes,
    approvedReviewsRes,
    vouchersIssuedRes,
    vouchersRedeemedRes,
    qrCodesRes,
    logsRes,
  ] = await Promise.all([
    db.from("menu_items").select("id", { count: "exact", head: true }),
    db
      .from("menu_items")
      .select("id", { count: "exact", head: true })
      .eq("is_available", true),
    db
      .from("menu_items")
      .select("id", { count: "exact", head: true })
      .eq("is_available", false),
    db.from("reviews").select("id", { count: "exact", head: true }),
    db
      .from("reviews")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    db
      .from("reviews")
      .select("id", { count: "exact", head: true })
      .eq("status", "approved"),
    db.from("reward_vouchers").select("id", { count: "exact", head: true }),
    db
      .from("reward_vouchers")
      .select("id", { count: "exact", head: true })
      .eq("status", "redeemed"),
    db.from("qr_codes").select("id", { count: "exact", head: true }),
    db
      .from("admin_activity_logs")
      .select("*, admin:profiles(full_name, email)")
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const stats = [
    {
      label: "Total Menu Items",
      value: totalDishesRes.count ?? 0,
      sub: `${availableDishesRes.count ?? 0} available · ${
        unavailableDishesRes.count ?? 0
      } unavailable`,
      href: "/admin/menu",
      icon: UtensilsCrossed,
    },
    {
      label: "Customer Reviews",
      value: totalReviewsRes.count ?? 0,
      sub: `${pendingReviewsRes.count ?? 0} pending · ${
        approvedReviewsRes.count ?? 0
      } approved`,
      href: "/admin/reviews",
      icon: MessageSquare,
    },
    {
      label: "Rewards Issued",
      value: vouchersIssuedRes.count ?? 0,
      sub: `${vouchersRedeemedRes.count ?? 0} redeemed`,
      href: "/admin/rewards",
      icon: Gift,
    },
    {
      label: "QR Codes Generated",
      value: qrCodesRes.count ?? 0,
      sub: "Main & branch welcome QRs",
      href: "/admin/qr-codes",
      icon: QrCode,
    },
  ];

  const logs = (logsRes.data as AdminActivityLog[]) ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Manage menu items, Lagos branches, reviews, reward vouchers, QR codes,
          and central payment settings.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-3xl border border-[#EDE2D4] bg-white p-5 shadow-2xs transition hover:border-[#F49A36]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-[#777777]">
                  {stat.label}
                </span>
                <Icon className="h-5 w-5 text-[#F49A36]" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#202020]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#777777]">{stat.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/menu"
          className="rounded-2xl bg-[#202020] p-5 text-[#FFF8EF] hover:bg-[#333333]"
        >
          <UtensilsCrossed className="h-5 w-5 text-[#F49A36]" />
          <p className="mt-3 font-bold">Manage Menu &amp; Prices</p>
          <p className="mt-1 text-xs text-[#CFC6BA]">
            Add dishes, upload food photos, and mark bestsellers.
          </p>
        </Link>
        <Link
          href="/admin/rewards"
          className="rounded-2xl bg-[#314A37] p-5 text-white hover:bg-[#263b2b]"
        >
          <TicketCheck className="h-5 w-5 text-[#F49A36]" />
          <p className="mt-3 font-bold">Verify &amp; Redeem Voucher</p>
          <p className="mt-1 text-xs text-white/80">
            Check ANGEL-XXXXXX codes presented by guests.
          </p>
        </Link>
        <Link
          href="/admin/qr-codes"
          className="rounded-2xl bg-[#F49A36] p-5 text-[#202020] hover:bg-[#e58a24]"
        >
          <QrCode className="h-5 w-5" />
          <p className="mt-3 font-bold">Download &amp; Print QRs</p>
          <p className="mt-1 text-xs text-[#202020]/80">
            Export PNG/SVG QR codes for each Lagos branch.
          </p>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#202020]">
          Recent Management Activity
        </h2>
        {logs.length === 0 ? (
          <p className="mt-4 text-sm text-[#777777]">
            No activity recorded yet.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#EDE2D4] text-xs uppercase text-[#777777]">
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5 pr-4">Entity</th>
                  <th className="py-2.5 pr-4">Admin</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE2D4]">
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 pr-4 font-semibold text-[#202020]">
                      {log.action.replaceAll("_", " ")}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#666666]">
                      {log.entity_type}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#666666]">
                      {log.admin?.full_name || "System"}
                    </td>
                    <td className="py-3 text-xs text-[#777777]">
                      {formatDate(log.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

