import Link from "next/link";
import { WifiOff } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 py-16 text-center">
      <BrandLogo brand="JUSTFUN" size="lg" showTagline />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#1E1E1E] text-[#E50914] ring-1 ring-[#2A2A2A]">
        <WifiOff className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-white">
        You appear to be offline
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#A1A1A1]">
        Please reconnect to the internet to browse live menu availability,
        submit orders, or view JUSTFITT memberships.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center rounded-2xl bg-[#E50914] px-5 text-sm font-semibold text-white"
      >
        Retry Connection
      </Link>
    </div>
  );
}

