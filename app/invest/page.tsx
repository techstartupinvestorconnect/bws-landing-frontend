import {
  InvestCtaSection,
  InvestHeroSection,
  InvestParametersSection,
  InvestProblemSection,
} from '@/components/invest/sections';

export default function Invest() {
  return (
    <div className="min-h-screen">
      <InvestHeroSection />
      <InvestProblemSection />
      <InvestParametersSection />
      <InvestCtaSection />
    </div>
  );
}
