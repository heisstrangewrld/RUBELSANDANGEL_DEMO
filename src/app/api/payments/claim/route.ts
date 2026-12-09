import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { hasSupabaseEnv } from "@/lib/supabase/server";
import { paymentClaimSchema } from "@/lib/validations/schemas";

export async function POST(request: NextRequest) {
  if (!hasSupabaseEnv() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Database service is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = paymentClaimSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payment claim." },
        { status: 400 }
      );
    }

    const adminDb = createAdminSupabaseClient();
    const { data, error } = await adminDb
      .from("payment_records")
      .insert({
        branch_id: parsed.data.branch_id || null,
        customer_name: parsed.data.customer_name || null,
        customer_reference: parsed.data.customer_reference,
        amount: parsed.data.amount || null,
        status: "pending_verification",
      })
      .select("id, status, created_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Could not record payment reference." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, record: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

