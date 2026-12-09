import React from "react";
import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  brand = "JUSTFUN",
  size = "md",
  showTagline = false,
  className,
}: {
  brand?: "JUSTFUN" | "JUSTFITT";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}) {
  const badgeSize =
    size === "sm"
      ? "h-9 w-9 text-xs rounded-xl"
      : size === "lg"
      ? "h-12 w-12 text-sm rounded-2xl"
      : "h-10 w-10 text-xs rounded-xl";

  const titleSize =
    size === "lg"
      ? "text-xl sm:text-2xl"
      : size === "sm"
      ? "text-base"
      : "text-lg";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center bg-[#E50914] font-display font-black tracking-tighter text-white shadow-sm",
          badgeSize
        )}
        aria-hidden="true"
      >
        {brand === "JUSTFITT" ? "JF+" : "JF"}
      </div>
      <div className="leading-none">
        <span
          className={cn(
            "block font-display font-black tracking-tight text-white",
            titleSize
          )}
        >
          {brand === "JUSTFITT" ? (
            <>
              JUST<span className="text-[#E50914]">FITT</span>
            </>
          ) : (
            <>
              JUST<span className="text-[#E50914]">FUN</span>
            </>
          )}
        </span>
        {showTagline && (
          <span className="mt-1 block text-[11px] font-medium tracking-wide text-[#A1A1A1]">
            {brand === "JUSTFITT"
              ? "Fitness · Strength · Wellness"
              : "Dining · Fitness · Lifestyle"}
          </span>
        )}
      </div>
    </div>
  );
}
