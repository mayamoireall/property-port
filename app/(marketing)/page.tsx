import { ApplySection } from "@/components/marketing/ApplySection";
import { FeatureGrid } from "@/components/marketing/FeatureGrid";
import { Footer } from "@/components/marketing/Footer";
import { Hero } from "@/components/marketing/Hero";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Nav } from "@/components/marketing/Nav";
import { PricingTeaser } from "@/components/marketing/PricingTeaser";
import { ProblemSolution } from "@/components/marketing/ProblemSolution";
import { TrustSection } from "@/components/marketing/TrustSection";

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Nav />
      <main>
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <FeatureGrid />
        <TrustSection />
        <PricingTeaser />
        <ApplySection />
      </main>
      <Footer />
    </div>
  );
}
