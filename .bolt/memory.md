# Project memory

## Product intent & audience

- Personal developer portfolio for a full-stack freelancer targeting individuals, startups, and businesses.
- Goal: convert visitors into clients — showcase real projects, skills, services, process, and a working contact form.
- Sections: hero, about (+ editable stats), skills, projects (Novayield, Northstar Federal, Trendyfishes), services (9), "Why Work With Me" (6 points), 6-step process, contact form, footer.

## Brand personality & voice

- Professional, trustworthy, quality-driven; "More Than Just Code. A Developer You Can Rely On."
- Agency-grade polish, not a generic template; footer tagline: "Designed with purpose. Built with passion."

## Visual design & UX direction

- Dark palette: near-black/charcoal background with a single emerald accent.
- Typography: Space Grotesk for headlines, Inter for body.
- Subtle grid backdrop in hero; floating code-editor visual with typing-style animation.
- Cards with icons, tech tags, subtle hover effects/transitions; scroll-triggered entrance animations via Framer Motion (restrained, lightweight).
- Case-study-style project cards with stylized preview visuals (no fabricated screenshots), "View Live Project" opening in new tab; visually dominant projects section.
- Fully responsive, accessible navigation, smooth scrolling, clean uncluttered layout.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; Framer Motion added for animations.
- Contact form saves messages to a Supabase table via migration; visitors submit, only owner reads via privileged access (no public read). Keep any Supabase credentials in secure storage/env — never hardcode.
- All personal/editable content centralized in `src/data/content.ts` (name, bio, stats, skills, projects, contact links); stats use conservative placeholders — do not invent numbers or testimonials; contact details are placeholders awaiting real values.
- Real project links: novayield.netlify.app, northstar-federal.netlify.app, trendyfishes.netlify.app.
- `@/` path alias maps to `src/`.

## Open questions & assumptions

- Real personal details pending: name, email, WhatsApp, LinkedIn, GitHub, other socials, bio intro, and true stat values — user to supply or edit `content.ts`.
- Stats values are placeholders to be replaced by user.
- Whether Supabase email notifications or an email service is also desired, or DB storage alone suffices.
- "View All Projects" button currently has no destination page — assume future addition.