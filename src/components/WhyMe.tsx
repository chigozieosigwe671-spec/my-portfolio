import { ShieldCheck, MessageSquare, Gem, Target, LifeBuoy, Lightbulb } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '@/components/ui';
import { whyMe } from '@/data/content';

const icons = [ShieldCheck, MessageSquare, Gem, Target, LifeBuoy, Lightbulb];

export default function WhyMe() {
  return (
    <Section id="why-me" className="relative">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'radial-gradient(800px 400px at 50% 0%, rgba(16,185,129,0.05), transparent 65%)',
        }}
      />
      <div className="relative">
        <SectionHeading
          eyebrow="Why Work With Me"
          title="More Than Just Code. A Developer You Can Rely On."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyMe.map((point, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={point.title} delay={0.05 * i}>
                <div className="h-full rounded-2xl border border-white/[0.07] bg-ink-900/60 p-7 transition-colors duration-300 hover:border-white/[0.14] sm:p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-400">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display mt-5 text-[17px] font-semibold tracking-tight text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-ink-400">{point.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
