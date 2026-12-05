import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireStaffProfile } from "@/lib/supabase/auth-guard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireStaffProfile([
    "super_admin",
    "admin",
    "staff",
  ]);

  if (!profile) {
    redirect("/admin/login");
  }

  return <AdminShell profile={profile}>{children}</AdminShell>;
}

