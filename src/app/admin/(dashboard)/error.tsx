"use client";

import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
      <AlertTriangle className="mx-auto h-10 w-10 text-red-600" />
      <h2 className="mt-4 text-xl font-extrabold text-[#202020]">
        Unable to Load Admin Section
      </h2>
      <p className="mt-2 text-sm text-[#666666]">
        {error.message || "Please check your Supabase environment variables and database migrations."}
      </p>
      <Button type="button" variant="primary" className="mt-6" onClick={reset}>
        <RefreshCw className="h-4 w-4" />
        Try Again
      </Button>
    </div>
  );
}

