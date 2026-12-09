import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "red" | "orange" | "forest" | "charcoal" | "muted" | "success" | "warning" | "danger";

const badgeVariants: Record<BadgeVariant, string> = {
  red: "bg-[#E50914]/15 text-[#FF4D58] border-[#E50914]/35",
  orange: "bg-[#E50914]/15 text-[#FF4D58] border-[#E50914]/35",
  forest: "bg-[#314A37]/30 text-emerald-300 border-[#314A37]/60",
  charcoal: "bg-[#151515] text-white border-[#2A2A2A]",
  muted: "bg-[#1E1E1E] text-[#A1A1A1] border-[#2A2A2A]",
  success: "bg-emerald-950/70 text-emerald-300 border-emerald-800/60",
  warning: "bg-amber-950/70 text-amber-300 border-amber-800/60",
  danger: "bg-red-950/70 text-red-300 border-red-800/60",
};

export function Badge({
  children,
  variant = "red",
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
