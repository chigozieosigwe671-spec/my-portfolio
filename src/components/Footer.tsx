import { Linkedin, Github, Twitter, Dribbble } from 'lucide-react';
import { navLinks, profile } from '@/data/content';

const socials = [
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'X / Twitter' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-ink-800 font-display text-sm font-semibold text-accent-400">
                {profile.initials}
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight text-white">
                {profile.name}
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
              Full Stack Developer building powerful, scalable, and beautifully designed digital
              experiences for businesses of every size.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-500">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-ink-300 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-500">Connect</p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('#') ? undefined : '_blank'}
                  rel={social.href.startsWith('#') ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-ink-400 transition-all duration-200 hover:border-accent-500/35 hover:text-accent-400"
                >
                  <social.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-[13px] text-ink-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-[13px] text-ink-400">
            Designed with purpose. <span className="text-white">Built with passion.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
