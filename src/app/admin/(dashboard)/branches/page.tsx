import { BranchManager } from "@/components/admin/BranchManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Branch } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminBranchesPage() {
  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("branches")
    .select("*")
    .order("sort_order", { ascending: true });

  return <BranchManager initialBranches={(data as Branch[]) ?? []} />;
}

