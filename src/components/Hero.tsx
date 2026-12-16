import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Sparkles } from 'lucide-react';
import { profile } from '@/data/content';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const } },
};

const codeLines = [
  { text: 'const developer = {', color: 'text-ink-200' },
  { text: '  name: "Full Stack Dev",', color: 'text-ink-200' },
  { text: '  stack: ["React", "Node", "SQL"],', color: 'text-ink-200' },
  { text: '  focus: "your next project",', color: 'text-ink-200' },
  { text: '  shipsOnTime: true,', color: 'text-ink-200' },
  { text: '};', color: 'text-ink-200' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-36 sm:pt-40 lg:pb-32 lg:pt-48">
      {/* backdrop */}
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'radial-gradient(700px 380px at 75% 8%, rgba(16,185,129,0.08), transparent 65%), radial-gradient(900px 500px at 10% 90%, rgba(16,185,129,0.05), transparent 60%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-ink-200">
              <span className="h-2 w-2 rounded-full bg-accent-400 animate-pulse-dot" />
              Available for Freelance Projects
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display mt-7 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
          >
            Building Digital Experiences That{' '}
            <span className="text-gradient">Make Businesses Stand Out.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-xl text-base leading-[1.75] text-ink-300">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-950 transition-all duration-200 hover:bg-ink-100"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.04]"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </motion.div>

        {/* Code editor visual */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-2xl border border-white/10 bg-ink-900/80 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur"
          >
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex items-center gap-2 font-mono text-[11px] text-ink-400">
                <Terminal className="h-3.5 w-3.5" />
                developer.ts
              </span>
            </div>
            <div className="px-6 py-6">
              <pre className="font-mono text-[13px] leading-[2]">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={line.text}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.15, duration: 0.4 }}
                    className="flex gap-5"
                  >
                    <span className="w-4 select-none text-right text-ink-600">{i + 1}</span>
                    <span className={line.color}>{line.text}</span>
                  </motion.div>
                ))}
              </pre>
              <div className="mt-2 flex gap-5">
                <span className="w-4 select-none" />
                <span className="inline-block h-4 w-2 bg-accent-400 animate-blink" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-8 -left-10 flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-xl backdrop-blur"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-medium text-white">Clean, maintainable code</p>
              <p className="text-[11px] text-ink-400">Built to scale with your business</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
