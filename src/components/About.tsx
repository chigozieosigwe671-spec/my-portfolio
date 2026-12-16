import { Reveal, Section, SectionHeading } from '@/components/ui';
import { profile, stats } from '@/data/content';

export default function About() {
  const paragraphs = [
    "I'm a passionate Full Stack Developer who enjoys turning complex ideas into functional, user-friendly digital products.",
    'I specialize in building modern web applications, responsive websites, and scalable digital solutions that combine great design with reliable functionality.',
    'Beyond writing code, I believe successful development is built on communication, consistency, attention to detail, and understanding what clients actually need.',
    'I take every project seriously, prioritize quality, and remain committed to delivering solutions that meet expectations and create real value.',
    'My goal is simple: to help individuals, startups, and businesses bring their ideas to life through technology.',
  ];

  return (
    <Section id="about">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="About Me" title="Turning ideas into working products." />
          <div className="mt-8 space-y-5">
            {paragraphs.map((p, i) => (
              <Reveal key={p} delay={0.06 * i}>
                <p className="text-[15px] leading-[1.8] text-ink-300">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.08 * i}>
                <div className="group rounded-2xl border border-white/[0.07] bg-ink-900/60 p-6 transition-colors duration-300 hover:border-accent-500/30 sm:p-7">
                  <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-ink-400">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-5 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-ink-900/80 to-ink-900/40 p-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-400">Currently</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-200">
                Accepting new freelance projects. Based in{' '}
                <span className="text-white">{profile.role}</span> time — working with clients worldwide.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
