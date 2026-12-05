import { ReviewModerationManager } from "@/components/admin/ReviewModerationManager";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Review } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const db = createAdminSupabaseClient();
  const { data } = await db
    .from("reviews")
    .select("*, branch:branches(id, name, slug)")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <ReviewModerationManager initialReviews={(data as Review[]) ?? []} />
  );
}

