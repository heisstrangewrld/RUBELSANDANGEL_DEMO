import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { Profile, UserRole } from "@/types/database";

export async function requireStaffProfile(
  allowedRoles: UserRole[] = ["super_admin", "admin", "staff"]
): Promise<{
  userId: string | null;
  userEmail: string | null;
  profile: Profile | null;
  error: string | null;
  status: number;
}> {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        userId: null,
        userEmail: null,
        profile: null,
        error: "Unauthorized",
        status: 401,
      };
    }

    // Try reading own profile via RLS first (works even without service role key)
    let profileData: Profile | null = null;
    const { data: rlsProfile, error: rlsError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    let adminErrorMsg: string | null = null;
    if (rlsProfile) {
      profileData = rlsProfile as Profile;
    } else if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const adminDb = createAdminSupabaseClient();
      const { data: adminProfile, error: adminError } = await adminDb
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (adminProfile) {
        profileData = adminProfile as Profile;
      } else if (adminError) {
        adminErrorMsg = adminError.message;
      }
    }

    if (!profileData) {
      const detail = [
        rlsError ? `RLS query: ${rlsError.message}` : null,
        adminErrorMsg ? `Admin query: ${adminErrorMsg}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return {
        userId: user.id,
        userEmail: user.email ?? null,
        profile: null,
        error: detail
          ? `Profile lookup failed (${detail})`
          : "Staff profile not found in public.profiles",
        status: 403,
      };
    }

    if (!profileData.is_active) {
      return {
        userId: user.id,
        userEmail: user.email ?? null,
        profile: null,
        error: "Account is deactivated",
        status: 403,
      };
    }

    if (!allowedRoles.includes(profileData.role)) {
      return {
        userId: user.id,
        userEmail: user.email ?? null,
        profile: null,
        error: "Insufficient permissions",
        status: 403,
      };
    }

    return {
      userId: user.id,
      userEmail: user.email ?? null,
      profile: profileData,
      error: null,
      status: 200,
    };
  } catch (err) {
    return {
      userId: null,
      userEmail: null,
      profile: null,
      error:
        err instanceof Error ? err.message : "Authentication check failed",
      status: 500,
    };
  }
}

export async function getAdminDashboardClient() {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return createAdminSupabaseClient();
  }
  return await createServerSupabaseClient();
}

export async function logAdminActivity(
  adminId: string,
  action: string,
  entityType: string,
  entityId?: string | null,
  details: Record<string, unknown> = {}
) {
  try {
    const db = process.env.SUPABASE_SERVICE_ROLE_KEY
      ? createAdminSupabaseClient()
      : await createServerSupabaseClient();
    await db.from("admin_activity_logs").insert({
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
