import type { Metadata } from "next";
import LandingHeader from "@/features/landing/components/LandingHeader";
import HeroSection from "@/features/landing/components/HeroSection";
import FeaturesSection from "@/features/landing/components/FeaturesSection";
import AssistantFeatureSection from "@/features/landing/components/AssistantFeatureSection";
import HowItWorksSection from "@/features/landing/components/HowItWorksSection";
import LandingCallToAction from "@/features/landing/components/LandingCallToAction";
import LandingFooter from "@/features/landing/components/LandingFooter";

export const metadata: Metadata = {
  title: "Lexora — Write Better. Express Smarter.",
  description:
    "A thoughtful AI writing companion for clearer drafts, better emails, summaries, tone changes, and translations.",
};

export default function LandingPage() {
  return (
    <div className="min-h-svh overflow-hidden bg-background text-foreground">
      <LandingHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AssistantFeatureSection />
        <HowItWorksSection />
        <LandingCallToAction />
      </main>
      <LandingFooter />
    </div>
  );
}
