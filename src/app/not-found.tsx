import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EF] px-6 py-16 text-center">
      <BrandLogo size="lg" showMotto />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#F49A36]/15 text-[#F49A36]">
        <UtensilsCrossed className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-3xl font-extrabold text-[#202020]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#777777]">
        The page you are looking for might have moved or does not exist. Head
        back to our menu or welcome hub.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/welcome"
          className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#F49A36] px-5 text-sm font-semibold text-[#202020] shadow-sm hover:bg-[#e58a24]"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to Welcome Hub
        </Link>
        <Link
          href="/menu"
          className="inline-flex h-11 items-center rounded-2xl border border-[#D8C9B8] bg-white px-5 text-sm font-semibold text-[#202020] hover:bg-[#FFF8EF]"
        >
          Explore Menu
        </Link>
      </div>
    </div>
  );
}

