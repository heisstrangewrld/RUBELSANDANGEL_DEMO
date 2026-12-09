import React from "react";
import Link from "next/link";
import { Dumbbell, UtensilsCrossed } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import type { SocialLinksSetting } from "@/types/database";

export function PublicFooter({
  socialLinks,
}: {
  socialLinks: SocialLinksSetting;
}) {
  return (
    <footer className="border-t border-[#2A2A2A] bg-[#090909] pb-24 text-white lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo brand="JUSTFUN" size="md" showTagline />
            <p className="text-sm leading-relaxed text-[#A1A1A1]">
              One lifestyle brand uniting elevated dining and hospitality
              (JUSTFUN) with modern strength, conditioning, and wellness
              (JUSTFITT).
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#E50914] hover:text-[#E50914]"
                >
                  Instagram
                </a>
              )}
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#E50914] hover:text-[#E50914]"
                >
                  Facebook
                </a>
              )}
              {socialLinks.tiktok && (
                <a
                  href={socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[#2A2A2A] bg-[#151515] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#E50914] hover:text-[#E50914]"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>

          {/* JUSTFUN Dining */}
          <div>
            <h3 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              JUSTFUN Dining
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A1]">
              <li>
                <Link href="/menu" className="hover:text-white">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-white">
                  Order &amp; Checkout
                </Link>
              </li>
              <li>
                <Link href="/payment" className="hover:text-white">
                  Payment &amp; Feedback
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white">
                  Guest Reviews
                </Link>
              </li>
              <li>
                <Link href="/rewards" className="hover:text-white">
                  Dining Rewards
                </Link>
              </li>
            </ul>
          </div>

          {/* JUSTFITT Gym */}
          <div>
            <h3 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E50914]">
              <Dumbbell className="h-3.5 w-3.5" />
              JUSTFITT Gym
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A1]">
              <li>
                <Link href="/justfitt" className="hover:text-white">
                  JUSTFITT Overview
                </Link>
              </li>
              <li>
                <Link href="/justfitt#programmes" className="hover:text-white">
                  Fitness Programmes
                </Link>
              </li>
              <li>
                <Link href="/justfitt#memberships" className="hover:text-white">
                  Membership Plans
                </Link>
              </li>
              <li>
                <Link href="/justfitt#trainers" className="hover:text-white">
                  Personal Training
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white">
                  Member Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Support */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Brand &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1A1]">
              <li>
                <Link href="/about" className="hover:text-white">
                  About JUSTFUN
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link href="/welcome" className="hover:text-white">
                  QR Guest Hub
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white">
                  My Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#2A2A2A] pt-6 text-xs text-[#777777] sm:flex-row">
          <p>
            © {new Date().getFullYear()} JUSTFUN &amp; JUSTFITT. All rights
            reserved.
          </p>
          <Link href="/admin/login" className="hover:text-white">
            Staff &amp; Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
