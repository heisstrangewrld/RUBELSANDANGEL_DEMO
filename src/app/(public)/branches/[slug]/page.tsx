import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  UtensilsCrossed,
} from "lucide-react";
import { getBranchBySlug } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = await getBranchBySlug(slug);
  if (!branch) return { title: "Branch Not Found" };
  return {
    title: `${branch.name} Branch`,
    description: `Visit Rubels and Angels at ${branch.address}`,
  };
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = await getBranchBySlug(slug);
  if (!branch) notFound();

  const hasRealPhone =
    branch.phone && !branch.phone.toLowerCase().includes("pending");

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/branches"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A89F94] hover:text-[#FFF8EF]"
      >
        <ArrowLeft className="h-4 w-4" />
        All Lagos Branches
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-[#2E2A25] bg-[#1A1A1A] shadow-sm">
        <div className="relative aspect-21/9 w-full bg-linear-to-br from-[#181818] to-[#2B2219]">
          {branch.image_url ? (
            <Image
              src={branch.image_url}
              alt={`Rubels and Angels ${branch.name}`}
              fill
              priority
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FFF8EF]">
              <MapPin className="h-10 w-10 text-[#F49A36]" />
              <h1 className="mt-2 text-3xl font-extrabold">
                {branch.name} Branch
              </h1>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <h1 className="text-3xl font-extrabold text-[#FFF8EF]">
            Rubels and Angels — {branch.name}
          </h1>

          <div className="mt-5 space-y-3 text-sm text-[#CFC6BA]">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F49A36]" />
              <span>{branch.address}</span>
            </p>
            {branch.opening_hours && (
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>{branch.opening_hours}</span>
              </p>
            )}
            <p className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F49A36]" />
              <span>
                {hasRealPhone
                  ? branch.phone
                  : "Branch phone number pending — configurable in Admin Dashboard"}
              </span>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/welcome?branch=${branch.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-2xl bg-[#F49A36] px-5 text-sm font-bold text-[#111111] hover:bg-[#e58a24]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Start Ordering for {branch.name}
            </Link>

            {branch.maps_url && (
              <a
                href={branch.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[#33302B] bg-[#242424] px-5 text-sm font-bold text-[#FFF8EF] hover:border-[#F49A36]"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

