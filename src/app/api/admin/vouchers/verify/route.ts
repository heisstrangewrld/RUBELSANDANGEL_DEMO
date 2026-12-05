import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminActivity, requireStaffProfile } from "@/lib/supabase/auth-guard";

export async function POST(request: NextRequest) {
  const { profile, error, status } = await requireStaffProfile([
    "super_admin",
    "admin",
    "staff",
  ]);
  if (!profile || error) {
    return NextResponse.json({ error }, { status });
  }

  try {
    const body = await request.json();
    const rawCode = String(body.code || "")
      .trim()
      .toUpperCase();
    const action = body.action === "redeem" ? "redeem" : "verify";
    const branchId = body.branch_id ? String(body.branch_id) : null;

    if (!rawCode) {
      return NextResponse.json(
        { error: "Please enter a voucher code." },
        { status: 400 }
      );
    }

    const adminDb = createAdminSupabaseClient();
    const { data: voucher, error: findErr } = await adminDb
      .from("reward_vouchers")
      .select("*")
      .eq("code", rawCode)
      .maybeSingle();

    if (findErr || !voucher) {
      return NextResponse.json(
        { error: "Voucher code not found." },
        { status: 404 }
      );
    }

    const isExpired = new Date(voucher.expires_at).getTime() < Date.now();
    if (isExpired && voucher.status === "active") {
      await adminDb
        .from("reward_vouchers")
        .update({ status: "expired" })
        .eq("id", voucher.id);
      return NextResponse.json(
        { error: "This voucher has expired.", voucher: { ...voucher, status: "expired" } },
        { status: 400 }
      );
    }

    if (voucher.status !== "active") {
      return NextResponse.json(
        {
          error: `Voucher cannot be used (status: ${voucher.status}).`,
          voucher,
        },
        { status: 400 }
      );
    }

    if (action === "verify") {
      return NextResponse.json({ ok: true, valid: true, voucher });
    }

    // Redeem atomically only while status = 'active'
    const { data: redeemed, error: redeemErr } = await adminDb
      .from("reward_vouchers")
      .update({
        status: "redeemed",
        redeemed_at: new Date().toISOString(),
        redeemed_by: profile.id,
        redeemed_branch_id: branchId,
      })
      .eq("id", voucher.id)
      .eq("status", "active")
      .select("*")
      .single();

    if (redeemErr || !redeemed) {
      return NextResponse.json(
        { error: "Voucher has already been redeemed." },
        { status: 409 }
      );
    }

    await logAdminActivity(
      profile.id,
      "redeem_voucher",
      "reward_voucher",
      voucher.id,
      { code: rawCode, branch_id: branchId }
    );

    return NextResponse.json({ ok: true, redeemed: true, voucher: redeemed });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

