-- RUBELS AND ANGELS - Seed Data
-- Note: Branches use verified Lagos addresses from the specification.
-- Menu items, bank details, WhatsApp numbers, and story copy are clearly marked
-- as starter placeholders to be replaced by the restaurant owner in /admin.

-- 1. FIVE LAGOS BRANCHES
insert into public.branches (name, slug, address, phone, whatsapp_number, opening_hours, maps_url, is_active, sort_order)
values
  (
    'Surulere',
    'surulere',
    'No. 52 Ogunlana Drive, Surulere, Lagos, Nigeria.',
    'Pending verification — update in Admin',
    null,
    'Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)',
    'https://www.google.com/maps/search/?api=1&query=52+Ogunlana+Drive+Surulere+Lagos+Nigeria',
    true,
    1
  ),
  (
    'Akoka',
    'akoka',
    'No. 11 University Road, Akoka, Yaba, Lagos, Nigeria.',
    'Pending verification — update in Admin',
    null,
    'Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)',
    'https://www.google.com/maps/search/?api=1&query=11+University+Road+Akoka+Yaba+Lagos+Nigeria',
    true,
    2
  ),
  (
    'Festac',
    'festac',
    'Plot 24, Festac Access Road, Amuwo Odofin, Lagos, Nigeria.',
    'Pending verification — update in Admin',
    null,
    'Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)',
    'https://www.google.com/maps/search/?api=1&query=Plot+24+Festac+Access+Road+Amuwo+Odofin+Lagos+Nigeria',
    true,
    3
  ),
  (
    'Ajao Estate',
    'ajao-estate',
    'No. 42 Osolo Way, Off Airport Road, Ajao Estate, Lagos, Nigeria.',
    'Pending verification — update in Admin',
    null,
    'Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)',
    'https://www.google.com/maps/search/?api=1&query=42+Osolo+Way+Ajao+Estate+Lagos+Nigeria',
    true,
    4
  ),
  (
    'Ikeja',
    'ikeja',
    'No. 27 Oba Akran, Ikeja, Lagos, Nigeria.',
    'Pending verification — update in Admin',
    null,
    'Mon - Sun: 9:00 AM - 10:00 PM (Placeholder)',
    'https://www.google.com/maps/search/?api=1&query=27+Oba+Akran+Ikeja+Lagos+Nigeria',
    true,
    5
  )
on conflict (slug) do nothing;

-- 2. STARTER CATEGORIES
insert into public.categories (name, slug, description, sort_order, is_active)
values
  ('Rice Dishes', 'rice-dishes', 'Signature smoky Jollof, fried rice, and special rice bowls.', 1, true),
  ('Swallow & Soups', 'swallow-and-soups', 'Rich Nigerian soups served with freshly prepared swallow.', 2, true),
  ('Grills', 'grills', 'Flame-grilled meats, suya-spiced cuts, and platters.', 3, true),
  ('Proteins', 'proteins', 'Peppered chicken, turkey, beef, fish, and sides.', 4, true),
  ('Pasta', 'pasta', 'Savory stir-fried and creamy pasta specials.', 5, true),
  ('Snacks', 'snacks', 'Freshly baked pastries, small chops, and quick bites.', 6, true),
  ('Drinks', 'drinks', 'Chilled juices, soft drinks, and house refreshers.', 7, true),
  ('Special Meals', 'special-meals', 'Chef-curated combos and signature platters.', 8, true)
on conflict (slug) do nothing;

-- 3. STARTER PLACEHOLDER MENU ITEMS
with cat as (
  select id, slug from public.categories
)
insert into public.menu_items (category_id, name, slug, description, price, is_available, is_bestseller, is_popular, is_recommended, sort_order)
values
  ((select id from cat where slug = 'rice-dishes'), 'Smoky Party Jollof Rice (Sample)', 'smoky-party-jollof-rice', 'Placeholder item — replace with official dish description and price in Admin.', 4500, true, true, true, true, 1),
  ((select id from cat where slug = 'rice-dishes'), 'Special Fried Rice (Sample)', 'special-fried-rice', 'Placeholder item — replace with official dish description and price in Admin.', 4800, true, false, true, false, 2),
  ((select id from cat where slug = 'swallow-and-soups'), 'Egusi Soup & Pounded Yam (Sample)', 'egusi-soup-pounded-yam', 'Placeholder item — replace with official dish description and price in Admin.', 6500, true, true, true, false, 3),
  ((select id from cat where slug = 'swallow-and-soups'), 'Efo Riro & Amala (Sample)', 'efo-riro-amala', 'Placeholder item — replace with official dish description and price in Admin.', 6200, true, false, false, true, 4),
  ((select id from cat where slug = 'grills'), 'Peppered Grilled Chicken Platter (Sample)', 'peppered-grilled-chicken-platter', 'Placeholder item — replace with official dish description and price in Admin.', 7500, true, true, true, true, 5),
  ((select id from cat where slug = 'proteins'), 'Asun (Spicy Grilled Goat Meat) (Sample)', 'asun-spicy-goat-meat', 'Placeholder item — replace with official dish description and price in Admin.', 5500, true, false, true, true, 6),
  ((select id from cat where slug = 'pasta'), 'Jollof Spaghetti Special (Sample)', 'jollof-spaghetti-special', 'Placeholder item — replace with official dish description and price in Admin.', 4200, true, false, false, true, 7),
  ((select id from cat where slug = 'drinks'), 'Chilled Zobo Refresher (Sample)', 'chilled-zobo-refresher', 'Placeholder item — replace with official dish description and price in Admin.', 1500, true, false, true, false, 8)
on conflict (slug) do nothing;

-- 4. SITE SETTINGS (Publicly readable settings)
insert into public.site_settings (setting_key, setting_value, is_public)
values
  (
    'bank_details',
    '{
      "bank_name": "Pending Official Bank Name (Update in Admin)",
      "account_name": "Rubels and Angels (Pending Verification)",
      "account_number": "0000000000",
      "instructions": "Transfer your bill total to the official Rubels and Angels company account above. Show your transfer receipt to your server or submit your reference below for verification.",
      "support_contact": "Ask your branch host or update support contact in Admin",
      "is_placeholder": true
    }'::jsonb,
    true
  ),
  (
    'whatsapp_settings',
    '{
      "business_number": "",
      "default_greeting": "Hello Rubels and Angels!",
      "support_contact": "",
      "is_configured": false
    }'::jsonb,
    true
  ),
  (
    'about_content',
    '{
      "headline": "We do food right...",
      "our_story": "Placeholder — Update Rubels and Angels authentic story in Admin > Settings.",
      "food_philosophy": "Placeholder — Share our culinary standards, fresh ingredients, and Nigerian hospitality philosophy.",
      "quality_commitment": "Placeholder — Describe our kitchen hygiene, sourcing, and consistency across all five Lagos branches.",
      "restaurant_experience": "Placeholder — Highlight our dine-in ambiance, fast-casual service, and convenient WhatsApp ordering."
    }'::jsonb,
    true
  ),
  (
    'homepage_content',
    '{
      "hero_title": "RUBELS AND ANGELS",
      "hero_motto": "We do food right...",
      "hero_subtitle": "Modern Nigerian fast-casual dining across five Lagos locations. Freshly prepared meals, effortless QR dining, and fast WhatsApp ordering.",
      "promise_title": "Our Promise",
      "promise_body": "Every dish is prepared with care, bold flavour, and warm Lagos hospitality across Surulere, Akoka, Festac, Ajao Estate, and Ikeja.",
      "announcement_banner": ""
    }'::jsonb,
    true
  ),
  (
    'social_links',
    '{
      "instagram": "",
      "facebook": "",
      "tiktok": "",
      "x": "",
      "email": ""
    }'::jsonb,
    true
  )
on conflict (setting_key) do nothing;

-- 5. DEFAULT REWARD CAMPAIGN
insert into public.reward_campaigns (
  name,
  description,
  discount_type,
  discount_value,
  minimum_spend,
  expiry_days,
  max_redemptions,
  max_per_customer,
  combinable_with_promotions,
  min_rating_required,
  is_active
)
values (
  'THANK YOU FOR DINING WITH US!',
  'Share your honest dining experience after your meal. Once your review is approved by our team, you will receive a unique single-use discount voucher for your next visit.',
  'percentage',
  10,
  5000,
  30,
  null,
  1,
  false,
  1,
  true
);

-- 6. DEFAULT QR CODES (Update NEXT_PUBLIC_SITE_URL in production and regenerate if needed)
insert into public.qr_codes (name, branch_id, destination_url, is_active)
select 'Main Restaurant QR', null, '/welcome', true
where not exists (select 1 from public.qr_codes where branch_id is null);

insert into public.qr_codes (name, branch_id, destination_url, is_active)
select b.name || ' Branch QR', b.id, '/welcome?branch=' || b.slug, true
from public.branches b
where not exists (select 1 from public.qr_codes q where q.branch_id = b.id);

