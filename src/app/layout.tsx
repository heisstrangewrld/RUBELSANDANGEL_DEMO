import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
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
    default: "JUSTFUN | Dining, Hospitality & JUSTFITT Fitness",
    template: "%s | JUSTFUN",
  },
  description:
    "JUSTFUN is a modern lifestyle brand combining elevated dining & hospitality with JUSTFITT — our dedicated gym, fitness, and wellness division.",
  openGraph: {
    title: "JUSTFUN — Dining, Hospitality & JUSTFITT Fitness",
    description:
      "Explore the JUSTFUN restaurant menu, order online, and train at JUSTFITT — two connected lifestyle experiences.",
    type: "website",
    locale: "en_NG",
    siteName: "JUSTFUN",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "JUSTFUN",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${outfit.variable}`}
    >
      <body className="min-h-screen bg-[#090909] font-sans text-white antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
