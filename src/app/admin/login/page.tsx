"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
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

      window.location.assign("/admin");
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] p-8 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size="md" showMotto />
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#242424] text-[#F49A36] ring-1 ring-[#33302B]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#FFF8EF]">
            Admin Portal Sign In
          </h1>
          <p className="mt-1 text-xs text-[#A89F94]">
            Authorised Rubels and Angels staff and administrators only.
          </p>
        </div>

        {errorMsg && (
          <div className="mt-5 rounded-2xl border border-red-800/60 bg-red-950/50 p-3 text-xs font-medium text-red-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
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
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold text-[#FFF8EF]"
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
              className="h-11 w-full rounded-2xl border border-[#33302B] bg-[#242424] px-4 text-sm text-[#FFF8EF] placeholder:text-[#777777] focus:border-[#F49A36] focus:outline-none"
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A89F94] hover:text-[#FFF8EF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Customer Website
          </Link>
        </div>
      </div>
    </div>
  );
}

