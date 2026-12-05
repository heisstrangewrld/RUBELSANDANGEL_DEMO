import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminActivity, requireStaffProfile } from "@/lib/supabase/auth-guard";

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

    if (!["confirmed", "rejected", "pending_verification"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const adminDb = createAdminSupabaseClient();
    const { data: updated, error: updateErr } = await adminDb
      .from("payment_records")
      .update({
        status: body.status,
        confirmation_method: body.confirmation_method || "Bank transfer verified by staff",
        notes: body.notes || null,
        confirmed_by: body.status === "confirmed" ? profile.id : null,
        confirmed_at: body.status === "confirmed" ? new Date().toISOString() : null,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (updateErr || !updated) {
      return NextResponse.json(
        { error: "Payment record not found." },
        { status: 404 }
      );
    }

    await logAdminActivity(profile.id, "update_payment_record", "payment_record", id, {
      status: body.status,
    });

    return NextResponse.json({ ok: true, record: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

