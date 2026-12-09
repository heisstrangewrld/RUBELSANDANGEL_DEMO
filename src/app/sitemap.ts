import type { MetadataRoute } from "next";
import { getPermanentBaseUrl } from "@/lib/qr/url";
import { getActiveCategories } from "@/lib/supabase/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getPermanentBaseUrl();
  const staticRoutes = [
    "",
    "/welcome",
    "/menu",
    "/order",
    "/justfitt",
    "/profile",
    "/about",
    "/payment",
    "/reviews",
    "/rewards",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/menu" ? "daily" : "weekly",
    priority: route === "" || route === "/justfitt" ? 1 : 0.8,
  }));

  const categories = await getActiveCategories();
  for (const category of categories) {
    entries.push({
      url: `${baseUrl}/menu/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
