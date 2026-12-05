"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Supabase is not configured. Check your environment variables."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EF] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#EDE2D4] bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size="md" showMotto />
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#202020] text-[#F49A36]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#202020]">
            Admin Portal Sign In
          </h1>
          <p className="mt-1 text-xs text-[#777777]">
            Authorised Rubels and Angels staff and administrators only.
          </p>
        </div>

        {errorMsg && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-bold text-[#202020]"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rubelsandangels.com"
              className="h-11 w-full rounded-2xl border border-[#D8C9B8] bg-[#FFF8EF] px-4 text-sm focus:border-[#F49A36] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold text-[#202020]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-2xl border border-[#D8C9B8] bg-[#FFF8EF] px-4 text-sm focus:border-[#F49A36] focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={loading}
            className="w-full"
          >
            Sign In to Dashboard
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777777] hover:text-[#202020]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Customer Website
          </Link>
        </div>
      </div>
    </div>
  );
}

