import { SiteSettingsManager } from "@/components/admin/SiteSettingsManager";
import { getPublicSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getPublicSiteSettings();
  return <SiteSettingsManager initialSettings={settings} />;
}

