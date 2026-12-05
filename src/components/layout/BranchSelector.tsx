"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { useBranch } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils/cn";

export function BranchSelector({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { branches, selectedBranch, selectBranchBySlug } = useBranch();

  if (branches.length === 0) return null;

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <MapPin className="h-4 w-4 shrink-0 text-[#F49A36]" aria-hidden="true" />
      <label htmlFor="branch-selector" className="sr-only">
        Select Lagos Branch
      </label>
      <select
        id="branch-selector"
        value={selectedBranch?.slug ?? ""}
        onChange={(e) => selectBranchBySlug(e.target.value)}
        className={cn(
          "rounded-xl border border-[#D8C9B8] bg-white font-semibold text-[#202020] focus:border-[#F49A36] focus:outline-none",
          compact ? "h-9 px-2.5 text-xs" : "h-10 px-3 text-sm"
        )}
      >
        {branches.map((branch) => (
          <option key={branch.id} value={branch.slug}>
            {branch.name} Branch
          </option>
        ))}
      </select>
    </div>
  );
}

