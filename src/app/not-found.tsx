import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 py-16 text-center">
      <BrandLogo brand="JUSTFUN" size="lg" showTagline />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E50914]/15 text-[#E50914]">
        <UtensilsCrossed className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-3xl font-extrabold text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#A1A1A1]">
        The page you are looking for might have moved or does not exist. Head
        back to JUSTFUN or JUSTFITT.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#E50914] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#F41B26]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/menu"
          className="inline-flex h-11 items-center rounded-2xl border border-[#2A2A2A] bg-[#1E1E1E] px-5 text-sm font-semibold text-white hover:border-[#E50914]"
        >
          Explore Menu
        </Link>
      </div>
    </div>
  );
}

