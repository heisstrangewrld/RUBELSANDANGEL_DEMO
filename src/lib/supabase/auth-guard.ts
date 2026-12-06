import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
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

    let profileData: Profile | null = null;
    const diagnostics: string[] = [];

    // 1. Try reading own profile via SSR cookie client
    const { data: rlsProfile, error: rlsError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (rlsProfile) {
      profileData = rlsProfile as Profile;
    } else {
      if (rlsError) diagnostics.push(`SSR: ${rlsError.message}`);

      // 2. Try explicit Bearer token client in case SSR didn't attach JWT
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (
        session?.access_token &&
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ) {
        const authedClient = createSupabaseJsClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          {
            global: {
              headers: {
                Authorization: `Bearer ${session.access_token}`,
              },
            },
          }
        );
        const { data: tokenProfile, error: tokenErr } = await authedClient
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (tokenProfile) {
          profileData = tokenProfile as Profile;
        } else if (tokenErr) {
          diagnostics.push(`Token: ${tokenErr.message}`);
        }
      }
    }

    // 3. Fallback to Service Role client
    if (!profileData) {
      const svcKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
      if (!svcKey) {
        diagnostics.push("SUPABASE_SERVICE_ROLE_KEY is missing in env");
      } else {
        const adminDb = createAdminSupabaseClient();
        const { data: adminProfile, error: adminError } = await adminDb
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (adminProfile) {
          profileData = adminProfile as Profile;
        } else if (adminError) {
          diagnostics.push(`Admin: ${adminError.message}`);
        } else {
          diagnostics.push(
            `Admin query returned 0 rows (key prefix: ${svcKey.slice(0, 8)}...)`
          );
        }
      }
    }

    if (!profileData) {
      return {
        userId: user.id,
        userEmail: user.email ?? null,
        profile: null,
        error:
          diagnostics.length > 0
            ? `Staff profile not found (${diagnostics.join(" | ")})`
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
