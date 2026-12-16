import { useState, type FormEvent } from 'react';
import { Mail, MessageCircle, Linkedin, Github, Globe, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { profile, projectTypes } from '@/data/content';

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClasses =
  'w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-ink-500 outline-none transition-colors duration-200 focus:border-accent-500/50 focus:bg-white/[0.05]';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      project_type: String(data.get('project_type') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setErrorMessage('Please fill in your name, email, and message.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    const { error } = await supabase.from('contact_messages').insert(payload);

    if (error) {
      setErrorMessage('Something went wrong while sending your message. Please try again.');
      setStatus('error');
      return;
    }

    setStatus('success');
    form.reset();
  }

  const contactLinks = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: MessageCircle, label: 'WhatsApp', value: profile.whatsapp, href: `https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'See my code', href: profile.github },
  ];

  return (
    <Section id="contact">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden
      />
      <SectionHeading
        eyebrow="Contact"
        title="Have an Idea? Let's Build Something Great Together."
        description="Whether you're launching a startup, building a business website, or developing a custom web application, I'm always open to discussing exciting projects and opportunities."
      />

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <Reveal>
          {status === 'success' ? (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-accent-500/25 bg-accent-500/[0.06] p-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500/15 text-accent-400">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h3 className="font-display mt-6 text-xl font-semibold text-white">Message sent</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-300">
                Thank you for reaching out. I&apos;ll get back to you as soon as possible — usually within
                one business day.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm text-white transition-colors hover:bg-white/[0.05]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-200">
                    Name
                  </label>
                  <input id="name" name="name" type="text" required placeholder="Your name" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-200">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClasses} />
                </div>
              </div>

              <div>
                <label htmlFor="project_type" className="mb-2 block text-sm font-medium text-ink-200">
                  Project Type
                </label>
                <select id="project_type" name="project_type" className={`${inputClasses} appearance-none`} defaultValue={projectTypes[0]}>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-ink-900 text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project — what are you building, and what do you need?"
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {status === 'error' ? (
                <p className="flex items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/[0.08] px-4 py-3 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errorMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-500 px-8 py-4 text-sm font-semibold text-ink-950 transition-all duration-200 hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    Sending
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-3">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-ink-900/60 p-5 transition-all duration-200 hover:border-white/[0.16] hover:bg-ink-900"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-400">
                  <link.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-ink-500">{link.label}</span>
                  <span className="mt-0.5 block truncate text-[15px] text-white transition-colors group-hover:text-accent-400">
                    {link.value}
                  </span>
                </span>
              </a>
            ))}

            <div className="mt-auto rounded-2xl border border-white/[0.07] bg-gradient-to-br from-ink-900/80 to-ink-900/40 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                <Globe className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <p className="mt-4 text-sm leading-relaxed text-ink-300">
                Prefer a quick call? Send a message with your availability and I&apos;ll set up a time that
                works for you.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
