import { Reveal, Section, SectionHeading } from '@/components/ui';
import { processSteps } from '@/data/content';

export default function Process() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Development Process"
        title="A clear path from idea to launch."
        description="Every project follows the same structured process, so you always know what is happening and what comes next."
      />

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, i) => (
          <Reveal key={step.title} delay={0.06 * i}>
            <div className="group relative flex gap-5 py-6">
              <div className="flex flex-col items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-900 font-mono text-sm text-accent-400 transition-colors duration-300 group-hover:border-accent-500/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {i < processSteps.length - 1 ? (
                  <span className="mt-2 w-px flex-1 bg-white/[0.08]" aria-hidden />
                ) : null}
              </div>
              <div className="pb-2">
                <h3 className="font-display text-[17px] font-semibold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-ink-400">{step.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
