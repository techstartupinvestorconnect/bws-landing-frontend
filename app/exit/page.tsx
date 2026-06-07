import {
  ExitCtaSection,
  ExitHeroSection,
  ExitProblemSection,
  ExitSolutionSection,
} from '@/components/exit/sections';

export default function Exit() {
  return (
    <div className="min-h-screen">
      <ExitHeroSection />
      <ExitProblemSection />
      <ExitSolutionSection />
      <ExitCtaSection />
    </div>
  );
}
