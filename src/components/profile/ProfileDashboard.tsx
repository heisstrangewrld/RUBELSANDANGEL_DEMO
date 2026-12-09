"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Dumbbell,
  LogOut,
  Save,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { formatDate, formatNaira } from "@/lib/utils/format";
import type { GymApplication, RestaurantOrder } from "@/types/database";

const LOCAL_ORDERS_KEY = "justfun_local_orders";
const LOCAL_APPLICATIONS_KEY = "justfitt_local_applications";

export function ProfileDashboard({
  initialUser,
  initialOrders,
  initialApplications,
  supabaseConfigured,
}: {
  initialUser: { id: string; email: string; fullName: string } | null;
  initialOrders: RestaurantOrder[];
  initialApplications: GymApplication[];
  supabaseConfigured: boolean;
}) {
  const { showToast } = useToast();
  const [user, setUser] = useState(initialUser);
  const [fullName, setFullName] = useState(initialUser?.fullName ?? "");
  const [savingName, setSavingName] = useState(false);

  // Auth form state when signed out
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Merge DB records with any guest session records
  const [orders, setOrders] = useState<RestaurantOrder[]>(initialOrders);
  const [applications, setApplications] =
    useState<GymApplication[]>(initialApplications);

  useEffect(() => {
    try {
      const localOrders = JSON.parse(
        localStorage.getItem(LOCAL_ORDERS_KEY) || "[]"
      );
      if (Array.isArray(localOrders) && localOrders.length > 0) {
        setOrders((prev) => {
          const seen = new Set(prev.map((o) => o.order_number));
          const extra = localOrders.filter(
            (o: RestaurantOrder) => !seen.has(o.order_number)
          );
          return [...prev, ...extra];
        });
      }

      const localApps = JSON.parse(
        localStorage.getItem(LOCAL_APPLICATIONS_KEY) || "[]"
      );
      if (Array.isArray(localApps) && localApps.length > 0) {
        setApplications((prev) => {
          const seen = new Set(prev.map((a) => a.id));
          const extra = localApps.filter(
            (a: GymApplication) => !seen.has(a.id)
          );
          return [...prev, ...extra];
        });
      }
    } catch {
      // ignore local storage errors
    }
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabaseConfigured) {
      showToast({
        title: "Supabase Auth not configured",
        description: "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        variant: "error",
      });
      return;
    }
    setAuthLoading(true);
    try {
      const supabase = createClient();
      if (authMode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email ?? email,
            fullName:
              (data.user.user_metadata?.full_name as string) || "JUSTFUN Member",
          });
          setFullName(
            (data.user.user_metadata?.full_name as string) || "JUSTFUN Member"
          );
          showToast({ title: "Signed in", variant: "success" });
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: signupName.trim() },
          },
        });
        if (error) throw error;
        if (data.user && data.session) {
          setUser({
            id: data.user.id,
            email: data.user.email ?? email,
            fullName: signupName.trim(),
          });
          setFullName(signupName.trim());
          showToast({ title: "Account created!", variant: "success" });
        } else {
          showToast({
            title: "Check your email",
            description: "Confirm your email address to complete registration.",
            variant: "info",
          });
        }
      }
    } catch (err) {
      showToast({
        title: "Authentication error",
        description: err instanceof Error ? err.message : "Failed",
        variant: "error",
      });
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingName(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName.trim() },
      });
      if (error) throw error;
      setUser({ ...user, fullName: fullName.trim() });
      showToast({ title: "Profile updated", variant: "success" });
    } catch (err) {
      showToast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Error",
        variant: "error",
      });
    } finally {
      setSavingName(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    showToast({ title: "Signed out", variant: "info" });
  };

  const activeMembership = applications.find((a) => a.status === "active");

  return (
    <div className="space-y-8">
      {/* Top Grid: Account & Membership Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Account Card */}
        <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  {user ? user.fullName : "Customer Account"}
                </h2>
                <p className="text-xs text-[#A1A1A1]">
                  {user
                    ? user.email
                    : "Sign in to sync orders & JUSTFITT memberships"}
                </p>
              </div>
            </div>

            {user && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSignOut}
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            )}
          </div>

          {user ? (
            <form onSubmit={handleUpdateProfile} className="mt-6 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#A1A1A1]">
                  Display Name
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 flex-1 rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    isLoading={savingName}
                  >
                    <Save className="h-3.5 w-3.5" />
                    Save
                  </Button>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAuth} className="mt-6 space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAuthMode("signin")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    authMode === "signin"
                      ? "bg-[#E50914] text-white"
                      : "bg-[#151515] text-[#A1A1A1]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("signup")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    authMode === "signup"
                      ? "bg-[#E50914] text-white"
                      : "bg-[#151515] text-[#A1A1A1]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {authMode === "signup" && (
                <input
                  type="text"
                  required
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="Full Name"
                  className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
                />
              )}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
              />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="h-10 w-full rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 text-sm text-white placeholder:text-[#666666]"
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={authLoading}
                className="w-full"
              >
                {authMode === "signin" ? "Sign In" : "Create Account"}
              </Button>
            </form>
          )}
        </div>

        {/* JUSTFITT Membership Status Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E50914]/15 text-[#E50914]">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    JUSTFITT Membership
                  </h2>
                  <p className="text-xs text-[#A1A1A1]">
                    Gym &amp; wellness status
                  </p>
                </div>
              </div>
              <Badge variant={activeMembership ? "success" : "muted"}>
                <ShieldCheck className="h-3 w-3" />
                {activeMembership ? "Active" : applications.length > 0 ? "Pending Review" : "No Plan"}
              </Badge>
            </div>

            {applications.length === 0 ? (
              <p className="mt-5 text-sm text-[#A1A1A1]">
                You haven&apos;t applied for a JUSTFITT gym membership yet.
                Explore our programmes and plans to get started.
              </p>
            ) : (
              <div className="mt-5 space-y-2.5">
                {applications.slice(0, 3).map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between rounded-2xl border border-[#2A2A2A] bg-[#151515] p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">{app.plan_name}</p>
                      <p className="mt-0.5 text-[#A1A1A1]">
                        Applied {formatDate(app.created_at)}
                      </p>
                    </div>
                    <Badge
                      variant={
                        app.status === "active"
                          ? "success"
                          : app.status === "pending"
                          ? "warning"
                          : "muted"
                      }
                    >
                      {app.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6">
            <Link
              href="/justfitt#memberships"
              className="inline-flex h-10 items-center rounded-xl bg-[#E50914] px-4 text-xs font-bold text-white hover:bg-[#F41B26]"
            >
              {applications.length > 0
                ? "Explore Other JUSTFITT Plans"
                : "Join JUSTFITT"}
            </Link>
          </div>
        </div>
      </div>

      {/* JUSTFUN Restaurant Order History */}
      <div className="rounded-3xl border border-[#2A2A2A] bg-[#1E1E1E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E50914]" />
            <h2 className="text-lg font-extrabold text-white">
              JUSTFUN Order History
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-xs font-bold text-[#E50914] hover:underline"
          >
            Order Food →
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-[#A1A1A1]">
            No restaurant orders placed yet in this session or account.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#2A2A2A] text-xs uppercase text-[#A1A1A1]">
                  <th className="py-2.5 pr-4">Order #</th>
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Items</th>
                  <th className="py-2.5 pr-4">Total</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2A2A]">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="py-3 pr-4 font-mono text-xs font-bold text-[#E50914]">
                      {ord.order_number}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#A1A1A1]">
                      {formatDate(ord.created_at)}
                    </td>
                    <td className="py-3 pr-4 text-xs text-white">
                      {ord.items
                        .map((i) => `${i.name} x${i.quantity}`)
                        .join(", ")}
                    </td>
                    <td className="py-3 pr-4 font-bold text-white">
                      {formatNaira(ord.total_amount)}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={
                          ord.status === "completed"
                            ? "success"
                            : ord.status === "cancelled"
                            ? "danger"
                            : "warning"
                        }
                      >
                        {ord.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

