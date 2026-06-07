import { ApplyFormSection, ApplyHeroSection } from '@/components/apply/sections';

export default function Apply() {
  return (
    <div className="min-h-screen">
      <ApplyHeroSection />
      <ApplyFormSection />
    </div>
  );
}
