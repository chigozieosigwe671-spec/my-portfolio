export const profile = {
  name: 'OSIGWE CHIGOZIE ISAAC',
  initials: 'OCI',
  role: 'Full Stack Developer',
  tagline:
    "I'm a Full Stack Developer passionate about transforming ideas into powerful, scalable, and beautifully designed digital experiences. From intuitive frontend interfaces to robust backend systems, I build solutions that help businesses grow and succeed.",
  email: 'osigwechigozie928@gmail.com',
  whatsapp: '+2347045872170',
  linkedin: 'https://linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
};

export const stats = [
  { label: 'Projects Completed', value: '10+' },
  { label: 'Technologies Used', value: '12+' },
  { label: 'Client Satisfaction', value: '100%' },
  { label: 'Years of Experience', value: '2+' },
];

export const skillCategories = [
  {
    title: 'Frontend Development',
    description: 'Interfaces that are fast, accessible, and a pleasure to use.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    description: 'Reliable server-side systems built to scale with your product.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Server-side Development'],
  },
  {
    title: 'Database & Backend Services',
    description: 'Structured data, secure access, and infrastructure that holds up.',
    skills: ['Supabase', 'PostgreSQL', 'Database Design', 'Authentication & Authorization'],
  },
  {
    title: 'Tools & Deployment',
    description: 'A modern workflow from first commit to production launch.',
    skills: ['Git', 'GitHub', 'Netlify', 'Vercel', 'VS Code', 'Flutter'],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  url: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: 'NovaYield',
    tagline: 'Financial Technology Platform',
    description:
      'A modern financial technology platform featuring a professional user dashboard and investment-related functionality.',
    highlights: [
      'Interface design & dashboard experience',
      'User authentication',
      'Transaction-related functionality',
      'Backend integration',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    url: 'https://novayield.netlify.app',
    accent: '#6EE7B7',
  },
  {
    name: 'NorthStar Federal',
    tagline: 'Financial Services Website',
    description:
      'A professional financial services website designed with a clean corporate identity and modern user experience.',
    highlights: ['Professional interface', 'Responsive design', 'Clear navigation', 'Financial-services presentation'],
    technologies: ['React', 'Tailwind CSS', 'Netlify'],
    url: 'https://northstar-federal.netlify.app',
    accent: '#93C5FD',
  },
  {
    name: 'TrendyFishes',
    tagline: 'Business Website',
    description:
      'A modern business website designed to establish an online presence and showcase products or services.',
    highlights: ['Visual presentation', 'Responsive layout', 'User experience', 'Business-focused design'],
    technologies: ['React', 'Tailwind CSS', 'Netlify'],
    url: 'https://trendyfishes.netlify.app',
    accent: '#FCD34D',
  },
];

export const services = [
  {
    title: 'Full Stack Web Development',
    description: 'Complete web applications built end-to-end — from the first design decision to a deployed, production-ready product.',
  },
  {
    title: 'Frontend Development',
    description: 'Pixel-perfect, responsive interfaces that feel fast and intuitive on every device and screen size.',
  },
  {
    title: 'Backend Development',
    description: 'Robust server-side architecture and business logic that keeps your application reliable as it grows.',
  },
  {
    title: 'Business Website Development',
    description: 'Professional websites that establish credibility, communicate value, and turn visitors into customers.',
  },
  {
    title: 'SaaS Application Development',
    description: 'Scalable software-as-a-service products with clean architecture, authentication, and subscription-ready foundations.',
  },
  {
    title: 'Dashboard & Admin Panel Development',
    description: 'Clear, data-driven dashboards that make complex information easy to understand and act on.',
  },
  {
    title: 'Database Design & Integration',
    description: 'Well-structured databases and secure integrations that keep your data consistent, safe, and fast to query.',
  },
  {
    title: 'Website Redesign & Optimization',
    description: 'Modernizing existing websites with better performance, improved UX, and a refreshed visual identity.',
  },
  {
    title: 'API Integration',
    description: 'Connecting your product to third-party services — payments, email, analytics, and more — done securely and reliably.',
  },
];

export const whyMe = [
  {
    title: 'Reliable Delivery',
    description: 'I take deadlines seriously and work with commitment to ensure projects are delivered as agreed.',
  },
  {
    title: 'Clear Communication',
    description:
      'I believe clients should always understand the progress of their projects. I maintain clear and consistent communication throughout development.',
  },
  {
    title: 'Quality-Driven Development',
    description:
      'I pay attention to functionality, performance, security, responsiveness, and the overall user experience.',
  },
  {
    title: 'Client-Focused Approach',
    description:
      "I take time to understand the client's vision and objectives before turning ideas into working solutions.",
  },
  {
    title: 'Long-Term Support',
    description:
      "My relationship with a client doesn't end when a website goes live. I value ongoing support, improvements, and long-term professional relationships.",
  },
  {
    title: 'Problem-Solving Mindset',
    description:
      'I approach challenges with creativity and technical knowledge, finding practical solutions that move projects forward.',
  },
];

export const processSteps = [
  { title: 'Discovery', description: "Understanding the client's ideas, goals, requirements, and expectations." },
  { title: 'Planning & Design', description: 'Creating the project structure, planning the features, and establishing the visual direction.' },
  { title: 'Development', description: 'Building the frontend, backend, database, and required integrations.' },
  { title: 'Testing & Optimization', description: 'Testing functionality, fixing issues, and optimizing performance and responsiveness.' },
  { title: 'Deployment', description: 'Launching the completed project and ensuring everything works correctly.' },
  { title: 'Support', description: 'Providing assistance, maintenance, and improvements when needed.' },
];

export const projectTypes = [
  'Business Website',
  'Web Application',
  'SaaS Product',
  'Dashboard / Admin Panel',
  'Website Redesign',
  'API Integration',
  'Something Else',
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];
