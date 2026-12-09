"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import type {
  AboutContentSetting,
  BankDetailsSetting,
  HomepageContentSetting,
  SocialLinksSetting,
  WhatsAppSettings,
} from "@/types/database";

export function SiteSettingsManager({
  initialSettings,
}: {
  initialSettings: {
    bankDetails: BankDetailsSetting;
    whatsappSettings: WhatsAppSettings;
    aboutContent: AboutContentSetting;
    homepageContent: HomepageContentSetting;
    socialLinks: SocialLinksSetting;
  };
}) {
  const { showToast } = useToast();
  const [bank, setBank] = useState(initialSettings.bankDetails);
  const [wa, setWa] = useState(initialSettings.whatsappSettings);
  const [about, setAbout] = useState(initialSettings.aboutContent);
  const [home, setHome] = useState(initialSettings.homepageContent);
  const [social, setSocial] = useState(initialSettings.socialLinks);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const saveSetting = async (
    key: string,
    value: unknown,
    label: string
  ) => {
    setSavingKey(key);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("site_settings").upsert(
        {
          setting_key: key,
          setting_value: value,
          is_public: true,
        },
        { onConflict: "setting_key" }
      );
      if (error) throw error;
      showToast({ title: `${label} saved`, variant: "success" });
    } catch (err) {
      showToast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Database error",
        variant: "error",
      });
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#202020] sm:text-3xl">
          Site, Bank &amp; WhatsApp Settings
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Configure the official central company bank account, WhatsApp ordering
          number, About Us story, and homepage copy.
        </p>
      </div>

      {/* Central Bank Account */}
      <section className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#202020]">
            Official Central Company Bank Account
          </h2>
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={Boolean(bank.is_placeholder)}
              onChange={(e) =>
                setBank({ ...bank, is_placeholder: e.target.checked })
              }
            />
            Mark as Placeholder
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold">Bank Name</label>
            <input
              type="text"
              value={bank.bank_name}
              onChange={(e) => setBank({ ...bank, bank_name: e.target.value })}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Account Name</label>
            <input
              type="text"
              value={bank.account_name}
              onChange={(e) =>
                setBank({ ...bank, account_name: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Account Number
            </label>
            <input
              type="text"
              value={bank.account_number}
              onChange={(e) =>
                setBank({ ...bank, account_number: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 font-mono text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold">
            Payment Instructions
          </label>
          <textarea
            rows={2}
            value={bank.instructions}
            onChange={(e) => setBank({ ...bank, instructions: e.target.value })}
            className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold">
            Customer Support Contact
          </label>
          <input
            type="text"
            value={bank.support_contact}
            onChange={(e) =>
              setBank({ ...bank, support_contact: e.target.value })
            }
            className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>

        <Button
          type="button"
          variant="primary"
          isLoading={savingKey === "bank_details"}
          onClick={() => saveSetting("bank_details", bank, "Bank details")}
        >
          <Save className="h-4 w-4" />
          Save Bank Details
        </Button>
      </section>

      {/* WhatsApp Settings */}
      <section className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#202020]">
          WhatsApp Ordering Settings
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold">
              Official WhatsApp Number (International, e.g. 2348012345678)
            </label>
            <input
              type="text"
              value={wa.business_number}
              onChange={(e) =>
                setWa({ ...wa, business_number: e.target.value })
              }
              placeholder="2348012345678"
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 font-mono text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Default Order Greeting
            </label>
            <input
              type="text"
              value={wa.default_greeting}
              onChange={(e) =>
                setWa({ ...wa, default_greeting: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Support Contact Text
            </label>
            <input
              type="text"
              value={wa.support_contact}
              onChange={(e) =>
                setWa({ ...wa, support_contact: e.target.value })
              }
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
        </div>

        <Button
          type="button"
          variant="forest"
          isLoading={savingKey === "whatsapp_settings"}
          onClick={() =>
            saveSetting(
              "whatsapp_settings",
              { ...wa, is_configured: Boolean(wa.business_number.trim()) },
              "WhatsApp settings"
            )
          }
        >
          <Save className="h-4 w-4" />
          Save WhatsApp Settings
        </Button>
      </section>

      {/* Homepage & Announcement */}
      <section className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#202020]">
          Homepage Content &amp; Announcement Banner
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold">Hero Title</label>
            <input
              type="text"
              value={home.hero_title}
              onChange={(e) => setHome({ ...home, hero_title: e.target.value })}
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Announcement Banner (Optional)
            </label>
            <input
              type="text"
              value={home.announcement_banner}
              onChange={(e) =>
                setHome({ ...home, announcement_banner: e.target.value })
              }
              placeholder="E.g. New JUSTFITT & JUSTFUN weekend combos!"
              className="h-10 w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold">Hero Subtitle</label>
          <textarea
            rows={2}
            value={home.hero_subtitle}
            onChange={(e) =>
              setHome({ ...home, hero_subtitle: e.target.value })
            }
            className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold">Promise Body</label>
          <textarea
            rows={2}
            value={home.promise_body}
            onChange={(e) => setHome({ ...home, promise_body: e.target.value })}
            className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
          />
        </div>
        <Button
          type="button"
          variant="primary"
          isLoading={savingKey === "homepage_content"}
          onClick={() =>
            saveSetting("homepage_content", home, "Homepage content")
          }
        >
          <Save className="h-4 w-4" />
          Save Homepage Content
        </Button>
      </section>

      {/* About Us */}
      <section className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#202020]">
          About Us Authentic Story
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold">Our Story</label>
            <textarea
              rows={3}
              value={about.our_story}
              onChange={(e) =>
                setAbout({ ...about, our_story: e.target.value })
              }
              className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Our Food Philosophy
            </label>
            <textarea
              rows={3}
              value={about.food_philosophy}
              onChange={(e) =>
                setAbout({ ...about, food_philosophy: e.target.value })
              }
              className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Commitment to Quality
            </label>
            <textarea
              rows={3}
              value={about.quality_commitment}
              onChange={(e) =>
                setAbout({ ...about, quality_commitment: e.target.value })
              }
              className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">
              Restaurant Experience
            </label>
            <textarea
              rows={3}
              value={about.restaurant_experience}
              onChange={(e) =>
                setAbout({ ...about, restaurant_experience: e.target.value })
              }
              className="w-full rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] p-3 text-sm"
            />
          </div>
        </div>
        <Button
          type="button"
          variant="primary"
          isLoading={savingKey === "about_content"}
          onClick={() => saveSetting("about_content", about, "About Us content")}
        >
          <Save className="h-4 w-4" />
          Save About Us Content
        </Button>
      </section>

      {/* Social Links */}
      <section className="space-y-4 rounded-3xl border border-[#EDE2D4] bg-white p-6">
        <h2 className="text-lg font-extrabold text-[#202020]">Social Links</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="url"
            placeholder="Instagram URL"
            value={social.instagram}
            onChange={(e) =>
              setSocial({ ...social, instagram: e.target.value })
            }
            className="h-10 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
          <input
            type="url"
            placeholder="Facebook URL"
            value={social.facebook}
            onChange={(e) => setSocial({ ...social, facebook: e.target.value })}
            className="h-10 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
          <input
            type="url"
            placeholder="TikTok URL"
            value={social.tiktok}
            onChange={(e) => setSocial({ ...social, tiktok: e.target.value })}
            className="h-10 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
          <input
            type="email"
            placeholder="Official Contact Email"
            value={social.email}
            onChange={(e) => setSocial({ ...social, email: e.target.value })}
            className="h-10 rounded-xl border border-[#D8C9B8] bg-[#FFF8EF] px-3 text-sm"
          />
        </div>
        <Button
          type="button"
          variant="secondary"
          isLoading={savingKey === "social_links"}
          onClick={() => saveSetting("social_links", social, "Social links")}
        >
          <Save className="h-4 w-4" />
          Save Social Links
        </Button>
      </section>
    </div>
  );
}

