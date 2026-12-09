import { createServerSupabaseClient, hasSupabaseEnv } from "@/lib/supabase/server";
import {
  FALLBACK_CATEGORIES,
  FALLBACK_MENU_ITEMS,
} from "@/lib/supabase/fallback-menu";
import type {
  AboutContentSetting,
  BankDetailsSetting,
  Category,
  GymMembershipPlan,
  GymProgramme,
  HomepageContentSetting,
  MenuItem,
  Promotion,
  Review,
  RewardCampaign,
  SocialLinksSetting,
  WhatsAppSettings,
} from "@/types/database";

const DEFAULT_BANK_DETAILS: BankDetailsSetting = {
  bank_name: "Pending Official Bank Name (Configure in Admin)",
  account_name: "JUSTFUN (Pending Verification)",
  account_number: "0000000000",
  instructions:
    "Transfer your order total to the official JUSTFUN company account above and submit your transfer reference below for verification.",
  support_contact: "Update official support contact in Admin > Settings",
  is_placeholder: true,
};

const DEFAULT_WHATSAPP: WhatsAppSettings = {
  business_number: "",
  default_greeting: "Hello JUSTFUN!",
  support_contact: "",
  is_configured: false,
};

const DEFAULT_ABOUT: AboutContentSetting = {
  headline: "Dining, Fitness & Lifestyle — Connected.",
  our_story:
    "Placeholder — Update JUSTFUN's authentic brand story in Admin > Settings.",
  food_philosophy:
    "Placeholder — Share JUSTFUN's culinary standards, fresh ingredients, and modern hospitality philosophy.",
  quality_commitment:
    "Placeholder — Describe our kitchen hygiene, sourcing, and consistent dining & gym experience.",
  restaurant_experience:
    "Placeholder — Highlight the seamless connection between JUSTFUN dining and JUSTFITT fitness.",
};

const DEFAULT_HOMEPAGE: HomepageContentSetting = {
  hero_title: "JUSTFUN",
  hero_motto: "Eat Well. Train Hard. Live Better.",
  hero_subtitle:
    "A unified lifestyle destination combining elevated dining and hospitality at JUSTFUN with modern strength, conditioning, and wellness at JUSTFITT.",
  promise_title: "Why JUSTFUN + JUSTFITT",
  promise_body:
    "Great nutrition and purposeful movement belong together. Enjoy chef-crafted meals at JUSTFUN and reach your fitness goals at JUSTFITT — all under one roof.",
  announcement_banner: "",
};

const DEFAULT_SOCIAL: SocialLinksSetting = {
  instagram: "",
  facebook: "",
  tiktok: "",
  x: "",
  email: "",
};

export const DEFAULT_GYM_MEMBERSHIPS: GymMembershipPlan[] = [
  {
    id: "placeholder-day-pass",
    name: "Day Pass (Placeholder)",
    slug: "day-pass",
    tagline: "Single-day full gym floor access",
    price: 0,
    billing_cycle: "daily",
    benefits: [
      "Full access to strength & cardio zones (Editable)",
      "Locker room & shower access",
      "Pricing to be confirmed by JUSTFITT management",
    ],
    is_featured: false,
    is_active: true,
    sort_order: 1,
    is_placeholder: true,
  },
  {
    id: "placeholder-monthly",
    name: "Monthly All-Access (Placeholder)",
    slug: "monthly-all-access",
    tagline: "Unlimited gym & group fitness access",
    price: 0,
    billing_cycle: "monthly",
    benefits: [
      "Unlimited access to all JUSTFITT training zones (Editable)",
      "Group fitness & conditioning sessions",
      "Initial fitness orientation",
      "JUSTFUN member dining perks (configurable)",
    ],
    is_featured: true,
    is_active: true,
    sort_order: 2,
    is_placeholder: true,
  },
  {
    id: "placeholder-pt-pro",
    name: "Personal Training Plus (Placeholder)",
    slug: "personal-training-plus",
    tagline: "Dedicated coaching + full facility access",
    price: 0,
    billing_cycle: "monthly",
    benefits: [
      "Everything in Monthly All-Access (Editable)",
      "1-on-1 personal trainer sessions",
      "Custom workout & nutrition alignment",
      "Priority booking & progress check-ins",
    ],
    is_featured: false,
    is_active: true,
    sort_order: 3,
    is_placeholder: true,
  },
];

export const DEFAULT_GYM_PROGRAMMES: GymProgramme[] = [
  {
    id: "prog-strength",
    title: "Strength Training",
    slug: "strength-training",
    summary:
      "Structured compound lifting, progressive overload, and functional strength zones (Editable placeholder).",
    intensity: "All Levels",
    schedule_note: "Schedule configurable",
    is_active: true,
    sort_order: 1,
  },
  {
    id: "prog-weight",
    title: "Weight Training",
    slug: "weight-training",
    summary:
      "Free weights, Olympic platforms, and targeted hypertrophy equipment for muscle development (Editable placeholder).",
    intensity: "Beginner – Pro",
    schedule_note: "Open gym & guided",
    is_active: true,
    sort_order: 2,
  },
  {
    id: "prog-cardio",
    title: "Cardio & Conditioning",
    slug: "cardio-conditioning",
    summary:
      "High-energy endurance, HIIT intervals, and metabolic conditioning to boost stamina (Editable placeholder).",
    intensity: "Moderate – High",
    schedule_note: "Daily sessions",
    is_active: true,
    sort_order: 3,
  },
  {
    id: "prog-pt",
    title: "Personal Training",
    slug: "personal-training",
    summary:
      "One-on-one coaching tailored to your body, goals, and schedule (Editable placeholder).",
    intensity: "Customised",
    schedule_note: "By appointment",
    is_active: true,
    sort_order: 4,
  },
  {
    id: "prog-general",
    title: "General Fitness & Wellness",
    slug: "general-fitness",
    summary:
      "Balanced mobility, core stability, and active lifestyle training paired with JUSTFUN nutrition (Editable placeholder).",
    intensity: "Accessible",
    schedule_note: "Flexible hours",
    is_active: true,
    sort_order: 5,
  },
];

export async function getGymMemberships(): Promise<GymMembershipPlan[]> {
  if (!hasSupabaseEnv()) return DEFAULT_GYM_MEMBERSHIPS;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("gym_memberships")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_GYM_MEMBERSHIPS;
    return data as GymMembershipPlan[];
  } catch {
    return DEFAULT_GYM_MEMBERSHIPS;
  }
}

export async function getGymProgrammes(): Promise<GymProgramme[]> {
  if (!hasSupabaseEnv()) return DEFAULT_GYM_PROGRAMMES;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("gym_programmes")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_GYM_PROGRAMMES;
    return data as GymProgramme[];
  } catch {
    return DEFAULT_GYM_PROGRAMMES;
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

