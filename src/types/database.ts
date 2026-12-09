export type UserRole = "super_admin" | "admin" | "staff";
export type ReviewStatus = "pending" | "approved" | "rejected" | "hidden";
export type DiscountType = "percentage" | "fixed";
export type VoucherStatus = "active" | "redeemed" | "expired" | "revoked";
export type PaymentStatus = "pending_verification" | "confirmed" | "rejected";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Branch {
  id: string;
  name: string;
  slug: string;
  address: string;
  phone: string | null;
  whatsapp_number: string | null;
  opening_hours: string | null;
  maps_url: string | null;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_bestseller: boolean;
  is_popular: boolean;
  is_recommended: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  category?: Category | null;
}

export interface BankDetailsSetting {
  bank_name: string;
  account_name: string;
  account_number: string;
  instructions: string;
  support_contact: string;
  is_placeholder?: boolean;
}

export interface WhatsAppSettings {
  business_number: string;
  default_greeting: string;
  support_contact: string;
  is_configured?: boolean;
}

export interface AboutContentSetting {
  headline: string;
  our_story: string;
  food_philosophy: string;
  quality_commitment: string;
  restaurant_experience: string;
}

export interface HomepageContentSetting {
  hero_title: string;
  hero_motto: string;
  hero_subtitle: string;
  promise_title: string;
  promise_body: string;
  announcement_banner: string;
}

export interface SocialLinksSetting {
  instagram: string;
  facebook: string;
  tiktok: string;
  x: string;
  email: string;
}

export interface Review {
  id: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string | null;
  branch_id: string | null;
  rating: number;
  review_text: string;
  status: ReviewStatus;
  is_featured: boolean;
  admin_reply: string | null;
  created_at: string;
  moderated_at: string | null;
  moderated_by: string | null;
  branch?: Pick<Branch, "id" | "name" | "slug"> | null;
}

export interface RewardCampaign {
  id: string;
  name: string;
  description: string | null;
  discount_type: DiscountType;
  discount_value: number;
  minimum_spend: number;
  expiry_days: number;
  max_redemptions: number | null;
  max_per_customer: number;
  eligible_branch_ids: string[] | null;
  combinable_with_promotions: boolean;
  min_rating_required: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface RewardVoucher {
  id: string;
  code: string;
  review_id: string | null;
  campaign_id: string | null;
  customer_phone: string | null;
  customer_email: string | null;
  discount_type: DiscountType;
  discount_value: number;
  minimum_spend: number;
  expires_at: string;
  status: VoucherStatus;
  redeemed_at: string | null;
  redeemed_by: string | null;
  redeemed_branch_id: string | null;
  created_at: string;
}

export interface QrCodeRecord {
  id: string;
  name: string;
  branch_id: string | null;
  destination_url: string;
  is_active: boolean;
  scan_count: number;
  created_at: string;
  updated_at: string;
  branch?: Pick<Branch, "id" | "name" | "slug"> | null;
}

export interface PaymentRecord {
  id: string;
  branch_id: string | null;
  customer_name: string | null;
  customer_reference: string;
  amount: number | null;
  status: PaymentStatus;
  confirmation_method: string | null;
  notes: string | null;
  confirmed_by: string | null;
  confirmed_at: string | null;
  created_at: string;
  branch?: Pick<Branch, "id" | "name" | "slug"> | null;
}

export interface Promotion {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  badge_text: string | null;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminActivityLog {
  id: string;
  admin_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
  admin?: Pick<Profile, "full_name" | "email"> | null;
}

export interface CartItem {
  menuItem: Pick<MenuItem, "id" | "name" | "slug" | "price" | "image_url">;
  quantity: number;
  notes?: string;
}

export type MembershipBillingCycle =
  | "daily"
  | "weekly"
  | "monthly"
  | "quarterly"
  | "annual";

export type MembershipApplicationStatus =
  | "pending"
  | "active"
  | "paused"
  | "cancelled";

export type RestaurantOrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

export interface GymMembershipPlan {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  price: number;
  billing_cycle: MembershipBillingCycle;
  benefits: string[];
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  is_placeholder?: boolean;
}

export interface GymProgramme {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  intensity: string | null;
  schedule_note: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface GymApplication {
  id: string;
  user_id: string | null;
  plan_id: string | null;
  plan_name: string;
  full_name: string;
  email: string;
  phone: string;
  fitness_goal: string | null;
  preferred_start_date: string | null;
  status: MembershipApplicationStatus;
  notes: string | null;
  created_at: string;
}

export interface RestaurantOrder {
  id: string;
  order_number: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  fulfillment_type: "dine_in" | "pickup" | "delivery";
  delivery_address: string | null;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    notes?: string;
  }>;
  total_amount: number;
  instructions: string | null;
  channel: "web" | "whatsapp";
  status: RestaurantOrderStatus;
  created_at: string;
}

