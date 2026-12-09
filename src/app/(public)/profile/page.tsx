import type { Metadata } from "next";
import { ProfileDashboard } from "@/components/profile/ProfileDashboard";
import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import type { GymApplication, RestaurantOrder } from "@/types/database";

export const metadata: Metadata = {
  title: "My Profile",
  description:
    "Manage your JUSTFUN restaurant orders, JUSTFITT gym membership status, and account settings.",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const supabaseConfigured = hasSupabaseEnv();
  let initialUser: { id: string; email: string; fullName: string } | null =
    null;
  let initialOrders: RestaurantOrder[] = [];
  let initialApplications: GymApplication[] = [];

  if (supabaseConfigured) {
    try {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        initialUser = {
          id: user.id,
          email: user.email ?? "",
          fullName:
            (user.user_metadata?.full_name as string) || "JUSTFUN Member",
        };

        const [ordersRes, appsRes] = await Promise.all([
          supabase
            .from("restaurant_orders")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(20),
          supabase
            .from("gym_applications")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(10),
        ]);

        initialOrders = (ordersRes.data as RestaurantOrder[]) ?? [];
        initialApplications = (appsRes.data as GymApplication[]) ?? [];
      }
    } catch {
      // ignore if tables not migrated yet
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#E50914]">
          JUSTFUN &amp; JUSTFITT Account
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-[#A1A1A1]">
          Track your JUSTFUN dining orders, JUSTFITT membership status, and
          account details in one place.
        </p>
      </div>

      <ProfileDashboard
        initialUser={initialUser}
        initialOrders={initialOrders}
        initialApplications={initialApplications}
        supabaseConfigured={supabaseConfigured}
      />
    </div>
  );
}

