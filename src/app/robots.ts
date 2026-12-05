import type { MetadataRoute } from "next";
import { getPermanentBaseUrl } from "@/lib/qr/url";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getPermanentBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

