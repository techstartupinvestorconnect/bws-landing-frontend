import type { ProcessStep } from '@/types/content';

interface ProcessStepCardProps {
  step: ProcessStep;
  index: number;
}

export function ProcessStepCard({ step, index }: ProcessStepCardProps) {
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <article className="flex flex-col relative bg-black pt-4">
      <div className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-6 bg-black w-max pr-4">
        [ {displayIndex} ]
      </div>
      <h4 className="text-sm font-bold text-zinc-100 mb-4 tracking-widest uppercase">{step.title}</h4>
      <p className="text-sm text-zinc-400 leading-relaxed pr-4">{step.description}</p>
    </article>
  );
}

interface ProcessStepsProps {
  steps: readonly ProcessStep[];
}

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <div className="grid md:grid-cols-4 gap-8 md:gap-4 relative">
      <div
        className="hidden md:block absolute top-[18px] left-0 right-0 h-px bg-zinc-800 -z-10 mx-12"
        aria-hidden
      />
      {steps.map((step, index) => (
        <ProcessStepCard key={step.id} step={step} index={index} />
      ))}
    </div>
  );
}
