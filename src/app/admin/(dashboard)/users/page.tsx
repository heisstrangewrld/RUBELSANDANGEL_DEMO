import { redirect } from "next/navigation";
import { AdminUsersManager } from "@/components/admin/AdminUsersManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { requireStaffProfile } from "@/lib/supabase/auth-guard";
import type { Profile } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const { profile } = await requireStaffProfile(["super_admin", "admin"]);
  if (!profile) redirect("/admin");

  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: true });

  return (
    <AdminUsersManager
      initialUsers={(data as Profile[]) ?? []}
      currentUserRole={profile.role}
    />
  );
}

