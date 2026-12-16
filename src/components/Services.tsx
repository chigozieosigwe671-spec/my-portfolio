import { Code2, MonitorSmartphone, Server, Building2, Layers, LayoutDashboard, Database, RefreshCw, Plug } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '@/components/ui';
import { services } from '@/data/content';

const icons = [Code2, MonitorSmartphone, Server, Building2, Layers, LayoutDashboard, Database, RefreshCw, Plug];

export default function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title="What I can build for you."
        description="From a single landing page to a complete web application — every service delivered with the same attention to detail."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={service.title} delay={0.05 * i}>
              <div className="group h-full rounded-2xl border border-white/[0.07] bg-ink-900/60 p-7 transition-all duration-300 hover:border-accent-500/25 hover:bg-ink-900">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-400 transition-colors duration-300 group-hover:border-accent-500/30 group-hover:bg-accent-500/10">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-display mt-5 text-[17px] font-semibold tracking-tight text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-ink-400">{service.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
