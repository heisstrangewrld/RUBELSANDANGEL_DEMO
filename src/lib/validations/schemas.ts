import { z } from "zod";

export const reviewSubmissionSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  branch_id: z.string().uuid().optional().nullable().or(z.literal("")),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Please select a rating from 1 to 5 stars.")
    .max(5, "Rating cannot exceed 5 stars."),
  review_text: z
    .string()
    .trim()
    .min(10, "Please share a few words about your experience (at least 10 characters).")
    .max(1000, "Review must be 1000 characters or fewer."),
  // Simple honeypot anti-spam field (must stay empty)
  website: z.string().max(0).optional(),
});

export const paymentClaimSchema = z.object({
  branch_id: z.string().uuid().optional().nullable().or(z.literal("")),
  customer_name: z.string().trim().max(80).optional().or(z.literal("")),
  customer_reference: z
    .string()
    .trim()
    .min(3, "Please enter your bank transfer reference or sender name.")
    .max(120, "Reference is too long."),
  amount: z.coerce
    .number()
    .positive("Amount must be greater than 0.")
    .max(10000000)
    .optional()
    .or(z.literal(0)),
});

export const menuItemSchema = z.object({
  name: z.string().trim().min(2, "Dish name is required.").max(120),
  slug: z.string().trim().min(2).max(140),
  category_id: z.string().uuid("Select a category.").nullable(),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  price: z.coerce.number().min(0, "Price cannot be negative."),
  image_url: z.string().trim().optional().or(z.literal("")),
  is_available: z.boolean().default(true),
  is_bestseller: z.boolean().default(false),
  is_popular: z.boolean().default(false),
  is_recommended: z.boolean().default(false),
  sort_order: z.coerce.number().int().default(0),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name is required.").max(80),
  slug: z.string().trim().min(2).max(100),
  description: z.string().trim().max(400).optional().or(z.literal("")),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const branchSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(100),
  address: z.string().trim().min(5).max(300),
  phone: z.string().trim().max(60).optional().or(z.literal("")),
  whatsapp_number: z.string().trim().max(30).optional().or(z.literal("")),
  opening_hours: z.string().trim().max(160).optional().or(z.literal("")),
  maps_url: z.string().trim().max(500).optional().or(z.literal("")),
  image_url: z.string().trim().optional().or(z.literal("")),
  is_active: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});

export const rewardCampaignSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  discount_type: z.enum(["percentage", "fixed"]),
  discount_value: z.coerce.number().positive(),
  minimum_spend: z.coerce.number().min(0).default(0),
  expiry_days: z.coerce.number().int().min(1).max(365).default(30),
  max_redemptions: z.coerce.number().int().positive().nullable().optional(),
  max_per_customer: z.coerce.number().int().min(1).default(1),
  combinable_with_promotions: z.boolean().default(false),
  min_rating_required: z.coerce.number().int().min(1).max(5).default(1),
  is_active: z.boolean().default(true),
});

export const gymApplicationSchema = z.object({
  plan_id: z.string().optional().nullable(),
  plan_name: z.string().trim().min(2, "Please select a membership plan."),
  full_name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  fitness_goal: z.string().trim().max(300).optional().or(z.literal("")),
  preferred_start_date: z.string().trim().optional().or(z.literal("")),
});

export const restaurantOrderSchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name.").max(100),
  customer_phone: z.string().trim().min(7, "Please enter a valid phone number.").max(25),
  customer_email: z.string().trim().email("Invalid email.").optional().or(z.literal("")),
  fulfillment_type: z.enum(["dine_in", "pickup", "delivery"]).default("pickup"),
  delivery_address: z.string().trim().max(300).optional().or(z.literal("")),
  instructions: z.string().trim().max(500).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        price: z.number().nonnegative(),
        quantity: z.number().int().positive(),
        notes: z.string().optional(),
      })
    )
    .min(1, "Your order must contain at least one item."),
});

export type ReviewSubmissionInput = z.infer<typeof reviewSubmissionSchema>;
export type PaymentClaimInput = z.infer<typeof paymentClaimSchema>;
export type MenuItemInput = z.infer<typeof menuItemSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type BranchInput = z.infer<typeof branchSchema>;
export type RewardCampaignInput = z.infer<typeof rewardCampaignSchema>;
export type GymApplicationInput = z.infer<typeof gymApplicationSchema>;
export type RestaurantOrderInput = z.infer<typeof restaurantOrderSchema>;

