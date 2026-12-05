import { RewardsManager } from "@/components/admin/RewardsManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Branch, RewardCampaign, RewardVoucher } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminRewardsPage() {
  const db = createAdminSupabaseClient();
  const [campaignRes, vouchersRes, branchesRes] = await Promise.all([
    db
      .from("reward_campaigns")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    db
      .from("reward_vouchers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
    db.from("branches").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <RewardsManager
      initialCampaign={(campaignRes.data as RewardCampaign) ?? null}
      initialVouchers={(vouchersRes.data as RewardVoucher[]) ?? []}
      branches={(branchesRes.data as Branch[]) ?? []}
    />
  );
}

