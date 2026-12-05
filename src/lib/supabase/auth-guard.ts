import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Profile, UserRole } from "@/types/database";

export async function requireStaffProfile(
  allowedRoles: UserRole[] = ["super_admin", "admin", "staff"]
): Promise<{ profile: Profile | null; error: string | null; status: number }> {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { profile: null, error: "Unauthorized", status: 401 };
    }

    const adminDb = createAdminSupabaseClient();
    const { data: profile, error: profileErr } = await adminDb
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (profileErr || !profile) {
      return { profile: null, error: "Staff profile not found", status: 403 };
    }

    const typed = profile as Profile;
    if (!typed.is_active) {
      return { profile: null, error: "Account is deactivated", status: 403 };
    }

    if (!allowedRoles.includes(typed.role)) {
      return { profile: null, error: "Insufficient permissions", status: 403 };
    }

    return { profile: typed, error: null, status: 200 };
  } catch {
    return { profile: null, error: "Authentication check failed", status: 500 };
  }
}

export async function logAdminActivity(
  adminId: string,
  action: string,
  entityType: string,
  entityId?: string | null,
  details: Record<string, unknown> = {}
) {
  try {
    const adminDb = createAdminSupabaseClient();
    await adminDb.from("admin_activity_logs").insert({
      admin_id: adminId,
      action,
      entity_type: entityType,
      entity_id: entityId ?? null,
      details,
    });
  } catch {
    // Non-blocking audit log
  }
}

