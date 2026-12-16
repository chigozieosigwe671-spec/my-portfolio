import { ArrowUpRight, ArrowRight, ExternalLink } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '@/components/ui';
import { projects, type Project } from '@/data/content';

function ProjectPreview({ project }: { project: Project }) {
  const first = project.name.split(' ')[0].toUpperCase();
  const second = project.name.split(' ').slice(1).join(' ').toUpperCase();

  return (
    <div
      className="relative aspect-[16/9] overflow-hidden rounded-t-2xl"
      style={{
        background: `linear-gradient(145deg, ${project.accent}14 0%, #101016 55%, #0a0a0f 100%)`,
      }}
      aria-hidden
    >
      {/* abstract browser window */}
      <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-ink-950/90 shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-ink-900/80 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-ink-600" />
            <span className="h-2 w-2 rounded-full bg-ink-600" />
            <span className="h-2 w-2 rounded-full bg-ink-600" />
            <span className="ml-2 h-3 flex-1 rounded-sm bg-white/[0.04]" />
          </div>
          <div className="px-4 py-5">
            <p className="font-display text-sm font-semibold tracking-wide text-white/90">
              {first}
              {second ? <span className="text-white/40"> {second}</span> : null}
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/[0.07]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-8 rounded" style={{ background: `${project.accent}26` }} />
              <div className="h-8 rounded bg-white/[0.05]" />
              <div className="h-8 rounded bg-white/[0.05]" />
            </div>
          </div>
        </div>
      </div>
      {/* accent glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl opacity-25"
        style={{ background: project.accent }}
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={0.08 * index}>
      <article className="group h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/60 transition-all duration-300 hover:border-white/[0.16] hover:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7)]">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label={`View ${project.name} live in a new tab`}
        >
          <div className="relative">
            <ProjectPreview project={project} />
            <div className="absolute inset-0 flex items-center justify-center bg-ink-950/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-950">
                Visit Live Project
                <ExternalLink className="h-4 w-4" />
              </span>
            </div>
          </div>
        </a>

        <div className="p-7 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: project.accent }}>
                {project.tagline}
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-white">
                {project.name}
              </h3>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} in a new tab`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-ink-300 transition-all duration-200 hover:border-accent-500/40 hover:text-accent-400"
            >
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </a>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-ink-300">{project.description}</p>

          <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-[13px] text-ink-400">
                <span className="h-1 w-1 shrink-0 rounded-full" style={{ background: project.accent }} />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-ink-300"
              >
                {tech}
              </span>
            ))}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent-400"
            >
              View Live Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected work, shipped and live."
        description="Real products in production. Each one designed, built, and delivered end-to-end."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.04]"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
