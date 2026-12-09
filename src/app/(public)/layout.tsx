import React from "react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppOrderDrawer } from "@/components/layout/WhatsAppOrderDrawer";
import { getPublicSiteSettings } from "@/lib/supabase/queries";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getPublicSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-[#090909]">
      <PublicHeader
        announcement={settings.homepageContent.announcement_banner}
      />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <PublicFooter socialLinks={settings.socialLinks} />
      <MobileBottomNav />
      <WhatsAppOrderDrawer whatsappSettings={settings.whatsappSettings} />
    </div>
  );
}
