import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JUSTFUN — Dining & JUSTFITT Fitness",
    short_name: "JUSTFUN",
    description:
      "JUSTFUN Restaurant & Hospitality and JUSTFITT Gym & Wellness — one connected lifestyle brand.",
    start_url: "/",
    display: "standalone",
    background_color: "#090909",
    theme_color: "#E50914",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
