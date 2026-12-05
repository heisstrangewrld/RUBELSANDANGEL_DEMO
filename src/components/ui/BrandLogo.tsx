import React from "react";
import { cn } from "@/lib/utils/cn";

export function BrandLogo({
  size = "md",
  showMotto = false,
  dark = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  showMotto?: boolean;
  dark?: boolean;
  className?: string;
}) {
  const iconBox =
    size === "sm"
      ? "h-9 w-9 text-sm rounded-xl"
      : size === "lg"
      ? "h-14 w-14 text-xl rounded-2xl"
      : "h-10 w-10 text-base rounded-xl";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center bg-[#202020] font-extrabold tracking-tight text-[#F49A36] ring-2 ring-[#F49A36]/40",
          iconBox
        )}
        aria-hidden="true"
      >
        R&amp;A
      </div>
      <div className="leading-tight">
        <span
          className={cn(
            "block font-display font-extrabold tracking-tight",
            size === "lg" ? "text-xl sm:text-2xl" : size === "sm" ? "text-sm" : "text-base",
            dark ? "text-[#FFF8EF]" : "text-[#202020]"
          )}
        >
          RUBELS AND ANGELS
        </span>
        {showMotto && (
          <span
            className={cn(
              "block text-xs font-medium italic",
              dark ? "text-[#F49A36]" : "text-[#777777]"
            )}
          >
            We do food right...
          </span>
        )}
      </div>
    </div>
  );
}

