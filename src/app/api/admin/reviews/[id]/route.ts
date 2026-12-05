import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminActivity, requireStaffProfile } from "@/lib/supabase/auth-guard";
import { issueRewardForApprovedReview } from "@/lib/rewards/engine";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { profile, error, status } = await requireStaffProfile([
    "super_admin",
    "admin",
  ]);
  if (!profile || error) {
    return NextResponse.json({ error }, { status });
  }

  try {
    const { id } = await params;
    const body = await request.json();

    const updates: Record<string, unknown> = {};
    if (
      body.status &&
      ["pending", "approved", "rejected", "hidden"].includes(body.status)
    ) {
      updates.status = body.status;
      updates.moderated_at = new Date().toISOString();
      updates.moderated_by = profile.id;
    }
    if (typeof body.is_featured === "boolean") {
      updates.is_featured = body.is_featured;
    }
    if (typeof body.admin_reply === "string") {
      updates.admin_reply = body.admin_reply.trim() || null;
    }

    const adminDb = createAdminSupabaseClient();
    const { data: updated, error: updateErr } = await adminDb
      .from("reviews")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (updateErr || !updated) {
      return NextResponse.json(
        { error: "Review not found or update failed." },
        { status: 404 }
      );
    }

    let rewardResult = null;
    if (body.status === "approved") {
      rewardResult = await issueRewardForApprovedReview(id);
    }

    await logAdminActivity(profile.id, "moderate_review", "review", id, {
      status: body.status,
      is_featured: body.is_featured,
      voucher_issued: rewardResult?.voucher?.code ?? null,
    });

    return NextResponse.json({
      ok: true,
      review: updated,
      reward: rewardResult,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

