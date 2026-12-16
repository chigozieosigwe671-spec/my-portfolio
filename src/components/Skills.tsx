import { Reveal, Section, SectionHeading } from '@/components/ui';
import { skillCategories } from '@/data/content';

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Technical Skills"
        title="A toolkit built for modern products."
        description="Technologies I work with daily to design, build, and ship complete web solutions."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {skillCategories.map((category, i) => (
          <Reveal key={category.title} delay={0.06 * i}>
            <div className="group h-full rounded-2xl border border-white/[0.07] bg-ink-900/60 p-7 transition-all duration-300 hover:border-white/[0.14] hover:bg-ink-900 sm:p-8">
              <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{category.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-ink-200 transition-colors duration-200 group-hover:border-accent-500/20 group-hover:text-ink-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
