import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "orange" | "forest" | "charcoal" | "muted" | "success" | "warning" | "danger";

const badgeVariants: Record<BadgeVariant, string> = {
  orange: "bg-[#F49A36]/15 text-[#F49A36] border-[#F49A36]/30",
  forest: "bg-[#314A37]/30 text-emerald-300 border-[#314A37]/60",
  charcoal: "bg-[#262626] text-[#FFF8EF] border-[#3A352F]",
  muted: "bg-[#242424] text-[#CFC6BA] border-[#33302B]",
  success: "bg-emerald-950/70 text-emerald-300 border-emerald-800/60",
  warning: "bg-amber-950/70 text-amber-300 border-amber-800/60",
  danger: "bg-red-950/70 text-red-300 border-red-800/60",
};

export function Badge({
  children,
  variant = "orange",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

