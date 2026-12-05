import { PromotionsManager } from "@/components/admin/PromotionsManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Promotion } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminPromotionsPage() {
  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("promotions")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <PromotionsManager initialPromotions={(data as Promotion[]) ?? []} />
  );
}

