import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rubels and Angels",
    short_name: "Rubels & Angels",
    description:
      "We do food right... Modern Nigerian fast-casual dining across five Lagos locations.",
    start_url: "/welcome",
    display: "standalone",
    background_color: "#FFF8EF",
    theme_color: "#F49A36",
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

