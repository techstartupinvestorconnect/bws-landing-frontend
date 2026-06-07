import {
  RaiseCtaSection,
  RaiseHeroSection,
  RaiseProblemSection,
  RaiseQualifyingSection,
  RaiseSolutionSection,
} from '@/components/raise/sections';

export default function Raise() {
  return (
    <div className="min-h-screen">
      <RaiseHeroSection />
      <RaiseProblemSection />
      <RaiseSolutionSection />
      <RaiseQualifyingSection />
      <RaiseCtaSection />
    </div>
  );
}
