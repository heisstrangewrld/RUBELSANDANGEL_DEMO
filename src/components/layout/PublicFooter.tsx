import React from "react";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import type { Branch, SocialLinksSetting } from "@/types/database";

export function PublicFooter({
  branches,
  socialLinks,
}: {
  branches: Branch[];
  socialLinks: SocialLinksSetting;
}) {
  return (
    <footer className="border-t border-[#EDE2D4] bg-[#202020] pb-24 text-[#FFF8EF] lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo size="md" showMotto dark />
            <p className="text-sm leading-relaxed text-[#CFC6BA]">
              Modern Nigerian fast-casual dining across five Lagos branches.
              Great food, warm hospitality, and effortless digital ordering.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-[#F49A36] hover:text-[#202020]"
                >
                  Instagram
                </a>
              )}
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-[#F49A36] hover:text-[#202020]"
                >
                  Facebook
                </a>
              )}
              {socialLinks.tiktok && (
                <a
                  href={socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-[#F49A36] hover:text-[#202020]"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F49A36]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CFC6BA]">
              <li>
                <Link href="/welcome" className="hover:text-white">
                  QR Welcome Hub
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-white">
                  Pay &amp; Review
                </Link>
              </li>
              <li>
                <Link href="/rewards" className="hover:text-white">
                  Discount Rewards
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Lagos Branches */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#F49A36]">
              Our Five Lagos Locations
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {branches.map((branch) => (
                <Link
                  key={branch.id}
                  href={`/branches/${branch.slug}`}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#F49A36]/50 hover:bg-white/10"
                >
                  <div className="flex items-center gap-2 font-bold text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#F49A36]" />
                    <span>{branch.name}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#CFC6BA]">
                    {branch.address}
                  </p>
                  {branch.phone && !branch.phone.toLowerCase().includes("pending") && (
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#F49A36]">
                      <Phone className="h-3 w-3" />
                      {branch.phone}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9E9589] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Rubels and Angels. &ldquo;We do food
            right...&rdquo;
          </p>
          <Link href="/admin/login" className="hover:text-white">
            Staff &amp; Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}

