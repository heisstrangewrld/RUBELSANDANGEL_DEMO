import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import {
  FALLBACK_CATEGORIES,
  FALLBACK_MENU_ITEMS,
} from "@/lib/supabase/fallback-menu";
import type {
  AboutContentSetting,
  BankDetailsSetting,
  Branch,
  Category,
  HomepageContentSetting,
  MenuItem,
  Promotion,
  Review,
  RewardCampaign,
  SocialLinksSetting,
  WhatsAppSettings,
} from "@/types/database";

const FALLBACK_BRANCHES: Branch[] = [
  {
    id: "00000000-0000-0000-0000-000000000001",
    name: "Surulere",
    slug: "surulere",
    address: "No. 52 Ogunlana Drive, Surulere, Lagos, Nigeria.",
    phone: "Pending verification",
    whatsapp_number: null,
    opening_hours: "Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)",
    maps_url:
      "https://www.google.com/maps/search/?api=1&query=52+Ogunlana+Drive+Surulere+Lagos+Nigeria",
    image_url: null,
    is_active: true,
    sort_order: 1,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-0000-0000-000000000002",
    name: "Akoka",
    slug: "akoka",
    address: "No. 11 University Road, Akoka, Yaba, Lagos, Nigeria.",
    phone: "Pending verification",
    whatsapp_number: null,
    opening_hours: "Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)",
    maps_url:
      "https://www.google.com/maps/search/?api=1&query=11+University+Road+Akoka+Yaba+Lagos+Nigeria",
    image_url: null,
    is_active: true,
    sort_order: 2,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-0000-0000-000000000003",
    name: "Festac",
    slug: "festac",
    address: "Plot 24, Festac Access Road, Amuwo Odofin, Lagos, Nigeria.",
    phone: "Pending verification",
    whatsapp_number: null,
    opening_hours: "Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)",
    maps_url:
      "https://www.google.com/maps/search/?api=1&query=Plot+24+Festac+Access+Road+Amuwo+Odofin+Lagos+Nigeria",
    image_url: null,
    is_active: true,
    sort_order: 3,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-0000-0000-000000000004",
    name: "Ajao Estate",
    slug: "ajao-estate",
    address: "No. 42 Osolo Way, Off Airport Road, Ajao Estate, Lagos, Nigeria.",
    phone: "Pending verification",
    whatsapp_number: null,
    opening_hours: "Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)",
    maps_url:
      "https://www.google.com/maps/search/?api=1&query=42+Osolo+Way+Ajao+Estate+Lagos+Nigeria",
    image_url: null,
    is_active: true,
    sort_order: 4,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-0000-0000-000000000005",
    name: "Ikeja",
    slug: "ikeja",
    address: "No. 27 Oba Akran, Ikeja, Lagos, Nigeria.",
    phone: "Pending verification",
    whatsapp_number: null,
    opening_hours: "Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)",
    maps_url:
      "https://www.google.com/maps/search/?api=1&query=27+Oba+Akran+Ikeja+Lagos+Nigeria",
    image_url: null,
    is_active: true,
    sort_order: 5,
    created_at: "",
    updated_at: "",
  },
];

const DEFAULT_BANK_DETAILS: BankDetailsSetting = {
  bank_name: "Pending Official Bank Name (Configure in Admin)",
  account_name: "Rubels and Angels (Pending Verification)",
  account_number: "0000000000",
  instructions:
    "Transfer your bill total to the official Rubels and Angels company account above. Show your transfer receipt to your server or submit your reference below for verification.",
  support_contact: "Ask your branch host or update support contact in Admin",
  is_placeholder: true,
};

const DEFAULT_WHATSAPP: WhatsAppSettings = {
  business_number: "",
  default_greeting: "Hello Rubels and Angels!",
  support_contact: "",
  is_configured: false,
};

const DEFAULT_ABOUT: AboutContentSetting = {
  headline: "We do food right...",
  our_story:
    "Placeholder — Update Rubels and Angels authentic story in Admin > Settings.",
  food_philosophy:
    "Placeholder — Share our culinary standards, fresh ingredients, and Nigerian hospitality philosophy.",
  quality_commitment:
    "Placeholder — Describe our kitchen hygiene, sourcing, and consistency across all five Lagos branches.",
  restaurant_experience:
    "Placeholder — Highlight our dine-in ambiance, fast-casual service, and convenient WhatsApp ordering.",
};

const DEFAULT_HOMEPAGE: HomepageContentSetting = {
  hero_title: "RUBELS AND ANGELS",
  hero_motto: "We do food right...",
  hero_subtitle:
    "Modern Nigerian fast-casual dining across five Lagos locations. Freshly prepared meals, effortless QR dining, and fast WhatsApp ordering.",
  promise_title: "Our Promise",
  promise_body:
    "Every dish is prepared with care, bold flavour, and warm Lagos hospitality across Surulere, Akoka, Festac, Ajao Estate, and Ikeja.",
  announcement_banner: "",
};

const DEFAULT_SOCIAL: SocialLinksSetting = {
  instagram: "",
  facebook: "",
  tiktok: "",
  x: "",
  email: "",
};

export async function getActiveBranches(): Promise<Branch[]> {
  if (!hasSupabaseEnv()) return FALLBACK_BRANCHES;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("branches")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_BRANCHES;
    return data as Branch[];
  } catch {
    return FALLBACK_BRANCHES;
  }
}

export async function getBranchBySlug(slug: string): Promise<Branch | null> {
  if (!hasSupabaseEnv()) {
    return FALLBACK_BRANCHES.find((b) => b.slug === slug) ?? null;
  }
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("branches")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();
    if (error || !data) {
      return FALLBACK_BRANCHES.find((b) => b.slug === slug) ?? null;
    }
    return data as Branch;
  } catch {
    return FALLBACK_BRANCHES.find((b) => b.slug === slug) ?? null;
  }
}

export async function getActiveCategories(): Promise<Category[]> {
  if (!hasSupabaseEnv()) return FALLBACK_CATEGORIES;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_CATEGORIES;
    return data as Category[];
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export async function getMenuItems(options?: {
  categorySlug?: string;
  onlyAvailable?: boolean;
}): Promise<MenuItem[]> {
  const filterFallback = () => {
    let items = FALLBACK_MENU_ITEMS;
    if (options?.onlyAvailable) items = items.filter((i) => i.is_available);
    if (options?.categorySlug) {
      items = items.filter((i) => i.category?.slug === options.categorySlug);
    }
    return items;
  };

  if (!hasSupabaseEnv()) return filterFallback();
  try {
    const supabase = await createServerSupabaseClient();
    let query = supabase
      .from("menu_items")
      .select("*, category:categories(*)")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (options?.onlyAvailable) {
      query = query.eq("is_available", true);
    }

    const { data, error } = await query;
    const items = (data as MenuItem[]) ?? [];

    if (error || items.length === 0) {
      return filterFallback();
    }

    if (options?.categorySlug) {
      return items.filter(
        (item) => item.category?.slug === options.categorySlug
      );
    }

    return items;
  } catch {
    return filterFallback();
  }
}

export async function getDishBySlug(slug: string): Promise<MenuItem | null> {
  if (!hasSupabaseEnv()) {
    return FALLBACK_MENU_ITEMS.find((i) => i.slug === slug) ?? null;
  }
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("menu_items")
      .select("*, category:categories(*)")
      .eq("slug", slug)
      .maybeSingle();
    if (data) return data as MenuItem;
    return FALLBACK_MENU_ITEMS.find((i) => i.slug === slug) ?? null;
  } catch {
    return FALLBACK_MENU_ITEMS.find((i) => i.slug === slug) ?? null;
  }
}

export async function getApprovedReviews(limit = 24): Promise<Review[]> {
  if (!hasSupabaseEnv()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("reviews")
      .select("*, branch:branches(id, name, slug)")
      .eq("status", "approved")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);
    return (data as Review[]) ?? [];
  } catch {
    return [];
  }
}

export async function getActiveRewardCampaign(): Promise<RewardCampaign | null> {
  if (!hasSupabaseEnv()) return null;
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("reward_campaigns")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    return (data as RewardCampaign) ?? null;
  } catch {
    return null;
  }
}

export async function getActivePromotions(): Promise<Promotion[]> {
  if (!hasSupabaseEnv()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("promotions")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });
    return (data as Promotion[]) ?? [];
  } catch {
    return [];
  }
}

export async function getPublicSiteSettings(): Promise<{
  bankDetails: BankDetailsSetting;
  whatsappSettings: WhatsAppSettings;
  aboutContent: AboutContentSetting;
  homepageContent: HomepageContentSetting;
  socialLinks: SocialLinksSetting;
}> {
  const defaults = {
    bankDetails: DEFAULT_BANK_DETAILS,
    whatsappSettings: DEFAULT_WHATSAPP,
    aboutContent: DEFAULT_ABOUT,
    homepageContent: DEFAULT_HOMEPAGE,
    socialLinks: DEFAULT_SOCIAL,
  };

  if (!hasSupabaseEnv()) return defaults;

  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("site_settings")
      .select("setting_key, setting_value")
      .eq("is_public", true);

    if (!data) return defaults;

    const map = new Map<string, Record<string, unknown>>();
    for (const row of data) {
      map.set(row.setting_key, row.setting_value as Record<string, unknown>);
    }

    return {
      bankDetails: {
        ...DEFAULT_BANK_DETAILS,
        ...(map.get("bank_details") as Partial<BankDetailsSetting> | undefined),
      },
      whatsappSettings: {
        ...DEFAULT_WHATSAPP,
        ...(map.get("whatsapp_settings") as Partial<WhatsAppSettings> | undefined),
      },
      aboutContent: {
        ...DEFAULT_ABOUT,
        ...(map.get("about_content") as Partial<AboutContentSetting> | undefined),
      },
      homepageContent: {
        ...DEFAULT_HOMEPAGE,
        ...(map.get("homepage_content") as Partial<HomepageContentSetting> | undefined),
      },
      socialLinks: {
        ...DEFAULT_SOCIAL,
        ...(map.get("social_links") as Partial<SocialLinksSetting> | undefined),
      },
    };
  } catch {
    return defaults;
  }
}

