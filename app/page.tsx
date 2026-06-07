import {
  FoundingCohortSection,
  HeroSection,
  HowItWorksSection,
  OurEdgeSection,
  PricingModelSection,
  ProblemSection,
  WhoThisIsForSection,
} from '@/components/home/sections';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <OurEdgeSection />
      <WhoThisIsForSection />
      <PricingModelSection />
      <FoundingCohortSection />
    </div>
  );
}
