import type { Metadata } from "next";
import { WelcomeExperience } from "@/components/qr/WelcomeExperience";

export const metadata: Metadata = {
  title: "Welcome",
  description:
    "Welcome to Rubels and Angels — We do food right... Explore our menu or make your payment and leave a review for exclusive rewards.",
};

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ branch?: string }>;
}) {
  const params = await searchParams;
  return <WelcomeExperience initialBranchSlug={params.branch} />;
}

