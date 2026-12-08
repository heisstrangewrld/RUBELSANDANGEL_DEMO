import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-6 py-16 text-center">
      <BrandLogo size="lg" showMotto />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#F49A36]/15 text-[#F49A36]">
        <UtensilsCrossed className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-3xl font-extrabold text-[#FFF8EF]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#A89F94]">
        The page you are looking for might have moved or does not exist. Head
        back to our menu or welcome hub.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/welcome"
          className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#F49A36] px-5 text-sm font-semibold text-[#111111] shadow-sm hover:bg-[#e58a24]"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to Welcome Hub
        </Link>
        <Link
          href="/menu"
          className="inline-flex h-11 items-center rounded-2xl border border-[#33302B] bg-[#1A1A1A] px-5 text-sm font-semibold text-[#FFF8EF] hover:bg-[#242424]"
        >
          Explore Menu
        </Link>
      </div>
    </div>
  );
}

