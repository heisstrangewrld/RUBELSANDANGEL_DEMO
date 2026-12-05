import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "orange" | "forest" | "charcoal" | "muted" | "success" | "warning" | "danger";

const badgeVariants: Record<BadgeVariant, string> = {
  orange: "bg-[#F49A36]/15 text-[#b4640b] border-[#F49A36]/30",
  forest: "bg-[#314A37]/12 text-[#314A37] border-[#314A37]/25",
  charcoal: "bg-[#202020] text-[#FFF8EF] border-[#202020]",
  muted: "bg-[#EDE2D4]/70 text-[#555555] border-[#EDE2D4]",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-red-50 text-red-700 border-red-200",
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

