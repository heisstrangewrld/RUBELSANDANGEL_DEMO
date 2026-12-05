import { PaymentOrdersManager } from "@/components/admin/PaymentOrdersManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { PaymentRecord } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("payment_records")
    .select("*, branch:branches(id, name, slug)")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <PaymentOrdersManager
      initialRecords={(data as PaymentRecord[]) ?? []}
    />
  );
}

