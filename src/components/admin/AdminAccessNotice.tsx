"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, LogOut } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export function AdminAccessNotice({
  userId,
  userEmail,
  error,
}: {
  userId: string;
  userEmail: string | null;
  error: string;
}) {
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EF] px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#EDE2D4] bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size="md" />
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-[#202020]">
            Admin Profile Setup Required
          </h1>
          <p className="mt-2 text-sm text-[#666666]">{error}</p>
        </div>

        <div className="mt-6 rounded-2xl bg-[#FFF8EF] p-4 text-xs text-[#444444]">
          <p className="font-bold text-[#202020]">Signed-in Auth User:</p>
          <p className="mt-1 font-mono break-all">UID: {userId}</p>
          {userEmail && <p className="font-mono">Email: {userEmail}</p>}
          <p className="mt-3 text-[#666666]">
            If you haven&apos;t linked this user in{" "}
            <code className="font-mono font-bold">public.profiles</code> yet,
            run this in your Supabase SQL Editor:
          </p>
          <pre className="mt-2 overflow-x-auto rounded-xl bg-[#202020] p-3 text-[11px] text-[#FFF8EF]">
{`insert into public.profiles (id, full_name, email, role, is_active)
values ('${userId}', 'Admin', '${userEmail ?? "admin@rubelsandangels.com"}', 'super_admin', true)
on conflict (id) do update set role = 'super_admin', is_active = true;`}
          </pre>
        </div>

        <div className="mt-6 flex justify-center">
          <Button type="button" variant="secondary" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Sign Out &amp; Try Another Account
          </Button>
        </div>
      </div>
    </div>
  );
}

