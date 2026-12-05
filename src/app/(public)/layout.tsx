import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppOrderDrawer } from "@/components/layout/WhatsAppOrderDrawer";
import {
  getActiveBranches,
  getPublicSiteSettings,
} from "@/lib/supabase/queries";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [branches, settings] = await Promise.all([
    getActiveBranches(),
    getPublicSiteSettings(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader
        announcement={settings.homepageContent.announcement_banner}
      />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <PublicFooter
        branches={branches}
        socialLinks={settings.socialLinks}
      />
      <MobileBottomNav />
      <WhatsAppOrderDrawer whatsappSettings={settings.whatsappSettings} />
    </div>
  );
}

