import type { Metadata } from "next";
import { WelcomeExperience } from "@/components/qr/WelcomeExperience";

export const metadata: Metadata = {
  title: "Welcome",
  description:
    "Welcome to JUSTFUN & JUSTFITT — explore our restaurant menu, make your payment, or join JUSTFITT fitness.",
};

export default function WelcomePage() {
  return <WelcomeExperience />;
}
