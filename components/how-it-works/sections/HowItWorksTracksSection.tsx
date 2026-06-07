import { JourneyTracks } from '@/components/ui/JourneyTrack';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { howItWorksContent } from '@/content/how-it-works';

export function HowItWorksTracksSection() {
  return (
    <SectionContainer variant="bordered" innerClassName="max-w-4xl mx-auto">
      <JourneyTracks tracks={howItWorksContent.tracks} />
    </SectionContainer>
  );
}
