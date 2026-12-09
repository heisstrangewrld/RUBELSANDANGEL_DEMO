import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { gymApplicationSchema } from "@/lib/validations/schemas";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = gymApplicationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid membership application." },
        { status: 400 }
      );
    }

    if (!hasSupabaseEnv() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        {
          ok: true,
          persisted: false,
          application: {
            id: `JFITT-${Date.now()}`,
            ...parsed.data,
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
    const isUuid =
      parsed.data.plan_id &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        parsed.data.plan_id
      );

    const { data, error } = await adminDb
      .from("gym_applications")
      .insert({
        user_id: userId,
        plan_id: isUuid ? parsed.data.plan_id : null,
        plan_name: parsed.data.plan_name,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        fitness_goal: parsed.data.fitness_goal || null,
        preferred_start_date: parsed.data.preferred_start_date || null,
        status: "pending",
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to submit membership application. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, persisted: true, application: data },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

