import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Branch } from "@/types/database";

export function BranchCard({ branch }: { branch: Branch }) {
  const hasRealPhone =
    branch.phone && !branch.phone.toLowerCase().includes("pending");

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-[#EDE2D4] bg-white shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-16/9 w-full bg-linear-to-br from-[#202020] to-[#3A2F26]">
        {branch.image_url ? (
          <Image
            src={branch.image_url}
            alt={`Rubels and Angels ${branch.name} Branch`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FFF8EF]">
            <MapPin className="h-8 w-8 text-[#F49A36]" />
            <p className="mt-2 font-display text-xl font-extrabold">
              {branch.name}
            </p>
            <p className="text-xs text-[#CFC6BA]">Lagos, Nigeria</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <h3 className="text-xl font-extrabold text-[#202020]">
            {branch.name} Branch
          </h3>

          <p className="flex items-start gap-2 text-sm text-[#555555]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F49A36]" />
            <span>{branch.address}</span>
          </p>

          {branch.opening_hours && (
            <p className="flex items-start gap-2 text-xs text-[#777777]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#314A37]" />
              <span>{branch.opening_hours}</span>
            </p>
          )}

          {hasRealPhone && (
            <p className="flex items-center gap-2 text-xs font-semibold text-[#202020]">
              <Phone className="h-4 w-4 shrink-0 text-[#F49A36]" />
              <span>{branch.phone}</span>
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2 pt-3">
          <Link
            href={`/branches/${branch.slug}`}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-[#202020] px-4 text-xs font-bold text-[#FFF8EF] transition hover:bg-[#333333]"
          >
            View Branch
          </Link>

          {branch.maps_url && (
            <a
              href={branch.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3.5 text-xs font-bold text-[#202020] hover:border-[#F49A36]"
            >
              Directions
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {branch.whatsapp_number && (
            <a
              href={`https://wa.me/${branch.whatsapp_number.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#314A37] px-3.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

