import Link from "next/link";
import { WifiOff } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EF] px-6 py-16 text-center">
      <BrandLogo size="lg" showMotto />
      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#202020] text-[#F49A36]">
        <WifiOff className="h-8 w-8" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-[#202020]">
        You appear to be offline
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#777777]">
        Please reconnect to the internet to browse live menu availability,
        submit reviews, or send a WhatsApp order. Offline ordering and payment
        verification are not supported.
      </p>
      <Link
        href="/welcome"
        className="mt-6 inline-flex h-11 items-center rounded-2xl bg-[#F49A36] px-5 text-sm font-semibold text-[#202020]"
      >
        Retry Connection
      </Link>
    </div>
  );
}

