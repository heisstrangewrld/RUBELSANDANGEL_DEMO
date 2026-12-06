import React from "react";
import Image from "next/image";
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
  const imgSize =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
      ? "h-16 w-16 sm:h-20 sm:w-20"
      : "h-12 w-12";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className={cn("relative shrink-0", imgSize)}>
        <Image
          src="/images/logo.png"
          alt="Rubels and Angels Logo"
          fill
          sizes="(max-width: 640px) 64px, 80px"
          className="object-contain"
          priority
        />
      </div>
      <div className="leading-tight">
        <span
          className={cn(
            "block font-display font-extrabold tracking-tight",
            size === "lg"
              ? "text-xl sm:text-2xl"
              : size === "sm"
              ? "text-sm sm:text-base"
              : "text-base sm:text-lg",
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
