import crypto from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { restaurantOrderSchema } from "@/lib/validations/schemas";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = restaurantOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid order data." },
        { status: 400 }
      );
    }

    const totalAmount = parsed.data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderNumber = `JF-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    if (!hasSupabaseEnv() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        {
          ok: true,
          persisted: false,
          order: {
            id: orderNumber,
            order_number: orderNumber,
            ...parsed.data,
            total_amount: totalAmount,
            status: "pending",
            created_at: new Date().toISOString(),
          },
        },
        { status: 201 }
      );
    }

    let userId: string | null = null;
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      userId = user?.id ?? null;
    } catch {
      userId = null;
    }

    const adminDb = createAdminSupabaseClient();
    const { data, error } = await adminDb
      .from("restaurant_orders")
      .insert({
        order_number: orderNumber,
        user_id: userId,
        customer_name: parsed.data.customer_name,
        customer_phone: parsed.data.customer_phone,
        customer_email: parsed.data.customer_email || null,
        fulfillment_type: parsed.data.fulfillment_type,
        delivery_address: parsed.data.delivery_address || null,
        items: parsed.data.items,
        total_amount: totalAmount,
        instructions: parsed.data.instructions || null,
        channel: "web",
        status: "pending",
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Could not save order. Please try again or order via WhatsApp." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, persisted: true, order: data },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid order payload." },
      { status: 400 }
    );
  }
}

