import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAccessNotice } from "@/components/admin/AdminAccessNotice";
import { requireStaffProfile } from "@/lib/supabase/auth-guard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId, userEmail, profile, error } = await requireStaffProfile([
    "super_admin",
    "admin",
    "staff",
  ]);

  if (!userId) {
    redirect("/admin/login");
  }

  if (!profile) {
    return (
      <AdminAccessNotice
        userId={userId}
        userEmail={userEmail}
        error={error ?? "Staff profile not found."}
      />
    );
  }

  return <AdminShell profile={profile}>{children}</AdminShell>;
}
