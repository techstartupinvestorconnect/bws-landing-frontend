import type { JourneyStep, JourneyTrack } from '@/types/content';

interface JourneyStepItemProps {
  step: JourneyStep;
  index: number;
}

function JourneyStepItem({ step, index }: JourneyStepItemProps) {
  const stepNumber = String(index + 1).padStart(2, '0');

  return (
    <article className="relative md:pl-20">
      <div className="hidden md:flex absolute left-0 top-0 w-14 h-14 bg-black border border-zinc-800 items-center justify-center text-xs font-mono text-zinc-500 z-10">
        {stepNumber}
      </div>
      <div className="mb-2">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500 mr-4">
          {step.stage}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-zinc-600">{step.duration}</span>
      </div>
      <h4 className="text-xl font-medium text-zinc-200 mb-3">{step.title}</h4>
      <p className="text-sm text-zinc-400 leading-relaxed">{step.text}</p>
    </article>
  );
}

interface JourneyTrackTimelineProps {
  track: JourneyTrack;
  className?: string;
}

export function JourneyTrackTimeline({ track, className }: JourneyTrackTimelineProps) {
  return (
    <section className={className}>
      <h2 className="text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-500 mb-4">
        {track.label}
      </h2>
      <h3 className="text-3xl font-serif italic text-zinc-200 mb-12">{track.title}</h3>

      <div className="relative pl-8 md:pl-0">
        <div
          className="hidden md:block absolute left-[28px] top-4 bottom-0 w-px bg-zinc-800"
          aria-hidden
        />
        <div className="space-y-12">
          {track.steps.map((step, index) => (
            <JourneyStepItem key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface JourneyTracksProps {
  tracks: readonly JourneyTrack[];
}

export function JourneyTracks({ tracks }: JourneyTracksProps) {
  return (
    <>
      {tracks.map((track, index) => (
        <JourneyTrackTimeline
          key={track.id}
          track={track}
          className={index < tracks.length - 1 ? 'mb-32' : undefined}
        />
      ))}
    </>
  );
}
