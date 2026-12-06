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
  ('By Popular Demand', 'by-popular-demand', 'Customer favourites ordered daily across Lagos.', 1, true),
  ('Birthday Package', 'birthday-package', 'Celebration meal bundles and party treats.', 2, true),
  ('Snacks', 'snacks', 'Freshly made savoury snacks and quick bites.', 3, true),
  ('Bread', 'bread', 'Soft, freshly baked loaves and rolls.', 4, true),
  ('Takeaway', 'takeaway', 'Convenient packed meals ready to go.', 5, true),
  ('General Meal', 'general-meal', 'Classic Nigerian rice and hearty main dishes.', 6, true),
  ('Staff Meals', 'staff-meals', 'Value daily meal options.', 7, true),
  ('Pastry', 'pastry', 'Golden meat pies, chicken pies, sausage rolls, and more.', 8, true),
  ('Sandwiches', 'sandwiches', 'Toasted and club sandwiches made fresh.', 9, true),
  ('Iftar Packages', 'iftar-packages', 'Curated evening breaking-fast meal packs.', 10, true),
  ('Pizza Combo Deals', 'pizza-combo-deals', 'Value pizza bundles with sides and drinks.', 11, true),
  ('Food in Bowls', 'food-in-bowls', 'Loaded rice, pasta, and protein bowls.', 12, true),
  ('Africana', 'africana', 'Authentic Nigerian swallows, soups, and local classics.', 13, true),
  ('Crispy World', 'crispy-world', 'Crunchy fried chicken, strips, and wings.', 14, true),
  ('Pizza Menu', 'pizza-menu', 'Hot oven-baked pizzas with signature toppings.', 15, true),
  ('Protein', 'protein', 'Grilled chicken, turkey, beef, asun, and fish.', 16, true),
  ('Angels Dessert', 'angels-dessert', 'Sweet treats, cakes, and chilled desserts.', 17, true),
  ('Pasta Fever', 'pasta-fever', 'Jollof spaghetti, creamy alfredo, and stir-fry pasta.', 18, true),
  ('Platters', 'platters', 'Sharing platters for groups, family, and events.', 19, true),
  ('Small Chops', 'small-chops', 'Samosas, spring rolls, puff-puff, and peppered gizzard.', 20, true),
  ('Towers', 'towers', 'Stacked burger and snack towers.', 21, true),
  ('Burger Party', 'burger-party', 'Juicy beef and chicken burgers for the crew.', 22, true),
  ('Sides', 'sides', 'Plantain, yam fries, coleslaw, and potato fries.', 23, true),
  ('Breakfast Extras', 'breakfast-extras', 'Morning add-ons, eggs, sausages, and teas.', 24, true),
  ('Waffles Et All', 'waffles-et-all', 'Warm golden waffles with sweet & savoury toppings.', 25, true),
  ('Tacos', 'tacos', 'Spiced grilled chicken and beef tacos.', 26, true),
  ('Wraps', 'wraps', 'Grilled shawarma and crispy chicken wraps.', 27, true),
  ('Burger Extras', 'burger-extras', 'Extra cheese, patties, bacon, and sauces.', 28, true),
  ('Drinks', 'drinks', 'Chilled juices, zobo, smoothies, and soft drinks.', 29, true),
  ('Christmas Menu', 'christmas-menu', 'Festive seasonal specials and holiday platters.', 30, true)
on conflict (slug) do nothing;

-- 3. STARTER PLACEHOLDER MENU ITEMS
with cat as (
  select id, slug from public.categories
)
insert into public.menu_items (category_id, name, slug, description, price, is_available, is_bestseller, is_popular, is_recommended, sort_order)
values
  ((select id from cat where slug = 'by-popular-demand'), 'Smoky Party Jollof & Grilled Chicken (Sample)', 'smoky-party-jollof-rice', 'Placeholder item — replace with official dish description and price in Admin.', 5500, true, true, true, true, 1),
  ((select id from cat where slug = 'general-meal'), 'Special Fried Rice & Peppered Turkey (Sample)', 'special-fried-rice', 'Placeholder item — replace with official dish description and price in Admin.', 6200, true, false, true, false, 2),
  ((select id from cat where slug = 'africana'), 'Egusi Soup & Pounded Yam (Sample)', 'egusi-soup-pounded-yam', 'Placeholder item — replace with official dish description and price in Admin.', 6800, true, true, true, false, 3),
  ((select id from cat where slug = 'crispy-world'), 'Crispy Chicken & Fries Box (Sample)', 'crispy-chicken-fries-box', 'Placeholder item — replace with official dish description and price in Admin.', 6500, true, true, true, true, 4),
  ((select id from cat where slug = 'protein'), 'Asun (Spicy Grilled Goat Meat) (Sample)', 'asun-spicy-goat-meat', 'Placeholder item — replace with official dish description and price in Admin.', 5500, true, false, true, true, 5),
  ((select id from cat where slug = 'pasta-fever'), 'Jollof Spaghetti Special (Sample)', 'jollof-spaghetti-special', 'Placeholder item — replace with official dish description and price in Admin.', 4500, true, false, true, true, 6),
  ((select id from cat where slug = 'pizza-menu'), 'Suya Beef & Pepperoni Pizza (Sample)', 'suya-beef-pepperoni-pizza', 'Placeholder item — replace with official dish description and price in Admin.', 9500, true, false, false, true, 7),
  ((select id from cat where slug = 'drinks'), 'Chilled Zobo Refresher (Sample)', 'chilled-zobo-refresher', 'Placeholder item — replace with official dish description and price in Admin.', 1500, true, false, false, false, 8)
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

