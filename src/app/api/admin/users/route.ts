import { NextResponse, type NextRequest } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminActivity, requireStaffProfile } from "@/lib/supabase/auth-guard";

export async function POST(request: NextRequest) {
  const { profile, error, status } = await requireStaffProfile(["super_admin"]);
  if (!profile || error) {
    return NextResponse.json({ error }, { status });
  }

  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const fullName = String(body.full_name || "").trim();
    const password = String(body.password || "");
    const role = ["super_admin", "admin", "staff"].includes(body.role)
      ? body.role
      : "staff";

    if (!email || !fullName || password.length < 8) {
      return NextResponse.json(
        { error: "Valid email, full name, and 8+ character password are required." },
        { status: 400 }
      );
    }

    const adminDb = createAdminSupabaseClient();
    const { data: authUser, error: createErr } =
      await adminDb.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (createErr || !authUser.user) {
      return NextResponse.json(
        { error: createErr?.message || "Could not create user." },
        { status: 400 }
      );
    }

    const { data: newProfile, error: profErr } = await adminDb
      .from("profiles")
      .insert({
        id: authUser.user.id,
        full_name: fullName,
        email,
        role,
        is_active: true,
      })
      .select("*")
      .single();

    if (profErr) {
      return NextResponse.json({ error: profErr.message }, { status: 500 });
    }

    await logAdminActivity(profile.id, "create_admin_user", "profile", authUser.user.id, {
      email,
      role,
    });

    return NextResponse.json({ ok: true, profile: newProfile }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  const { profile, error, status } = await requireStaffProfile(["super_admin"]);
  if (!profile || error) {
    return NextResponse.json({ error }, { status });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "User ID required." }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};
    if (["super_admin", "admin", "staff"].includes(body.role)) {
      updates.role = body.role;
    }
    if (typeof body.is_active === "boolean") {
      updates.is_active = body.is_active;
    }

    const adminDb = createAdminSupabaseClient();
    const { data: updated, error: updErr } = await adminDb
      .from("profiles")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (updErr || !updated) {
      return NextResponse.json({ error: "Failed to update user." }, { status: 400 });
    }

    await logAdminActivity(profile.id, "update_admin_user", "profile", id, updates);

    return NextResponse.json({ ok: true, profile: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

