import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { getActiveBranches } from "@/lib/supabase/queries";
import { getPermanentBaseUrl } from "@/lib/qr/url";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getPermanentBaseUrl()),
  title: {
    default: "Rubels and Angels | We do food right...",
    template: "%s | Rubels and Angels",
  },
  description:
    "Modern Nigerian fast-casual dining across five Lagos branches: Surulere, Akoka, Festac, Ajao Estate, and Ikeja. Explore our menu, order on WhatsApp, or pay & review.",
  openGraph: {
    title: "Rubels and Angels — We do food right...",
    description:
      "Discover delicious Nigerian meals across our five Lagos locations. Explore our menu and order effortlessly via WhatsApp.",
    type: "website",
    locale: "en_NG",
    siteName: "Rubels and Angels",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Rubels & Angels",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const branches = await getActiveBranches();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen bg-[#111111] font-sans text-[#FFF8EF] antialiased">
        <AppProviders initialBranches={branches}>{children}</AppProviders>
      </body>
    </html>
  );
}

