import { QrCodeManager } from "@/components/admin/QrCodeManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Branch, QrCodeRecord } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminQrCodesPage() {
  const db = createAdminSupabaseClient();
  const [qrRes, branchesRes] = await Promise.all([
    db
      .from("qr_codes")
      .select("*, branch:branches(id, name, slug)")
      .order("created_at", { ascending: true }),
    db.from("branches").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <QrCodeManager
      initialQrCodes={(qrRes.data as QrCodeRecord[]) ?? []}
      branches={(branchesRes.data as Branch[]) ?? []}
    />
  );
}

