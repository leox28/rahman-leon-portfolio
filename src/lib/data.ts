/**
 * Single source of truth for all portfolio content.
 * Update this file to change the site — no component edits required.
 */

export type NavItem = { id: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const PROFILE = {
  name: "Rahman Leon",
  firstName: "Rahman",
  title: "Student | Software Developer | AI Enthusiast",
  /** Rotating words shown in the hero headline. */
  roles: ["Software Developer", "AI Enthusiast", "Problem Solver"],
  location: "Rajshahi, Bangladesh",
  education: "Rajshahi Government City College (HSC)",
  /** Placeholder — replace with a real address before going live. */
  email: "hello@rahamanleon.dev",
  github: "https://github.com/rahamanleon",
  /** Placeholder — replace with a real profile URL. */
  facebook: "https://www.facebook.com/rahamanleon",
  about: [
    "I'm Rahman Leon, a student and software developer passionate about programming, technology, and artificial intelligence.",
    "I enjoy building practical projects, exploring new technologies, and continuously improving my development skills. My focus is on crafting clean, reliable software — from full-stack web apps to intelligent, AI-powered tools.",
  ],
};

export type SocialLink = {
  label: string;
  href: string;
  /** Icon key resolved by the Icon component. */
  icon: "github" | "facebook" | "mail" | "location";
};

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: PROFILE.github, icon: "github" },
  { label: "Facebook", href: PROFILE.facebook, icon: "facebook" },
  { label: "Email", href: `mailto:${PROFILE.email}`, icon: "mail" },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React.js", "Node.js", "Express.js"],
  },
  {
    category: "Databases",
    skills: ["MongoDB"],
  },
  {
    category: "Specialties",
    skills: ["API Development", "AI Integration", "Automation"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  /** Placeholder repo URL — replace before going live. */
  github: string;
  /** Optional live demo — placeholder until available. */
  demo?: string;
  featured?: boolean;
  /** Gradient used for the card's accent glow. */
  gradient: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Dora AI Assistant",
    description:
      "An AI assistant focused on natural conversational interaction, persistent user memory, web search, and a suite of AI-powered capabilities.",
    tags: ["AI", "Node.js", "API Development", "Automation"],
    github: "https://github.com/rahamanleon/dora-ai-assistant",
    demo: "https://dora-ai.vercel.app",
    featured: true,
    gradient: "linear-gradient(135deg, #7c5cff, #22d3ee)",
  },
  {
    title: "WhatsApp Bot",
    description:
      "A customizable WhatsApp bot featuring command-based functionality, workflow automation, and seamless AI integration.",
    tags: ["Node.js", "Automation", "AI Integration"],
    github: "https://github.com/rahamanleon/whatsapp-bot",
    featured: true,
    gradient: "linear-gradient(135deg, #22d3ee, #34d399)",
  },
  {
    title: "More Experiments",
    description:
      "A space for upcoming projects, experiments, and explorations. New builds are on the way — stay tuned.",
    tags: ["React.js", "JavaScript", "Open Source"],
    github: "https://github.com/rahamanleon",
    gradient: "linear-gradient(135deg, #f472b6, #7c5cff)",
  },
];

export type Education = {
  school: string;
  program: string;
  period: string;
  location: string;
  note: string;
};

export const EDUCATION: Education[] = [
  {
    school: "Rajshahi Government City College",
    program: "Higher Secondary Certificate (HSC)",
    period: "Currently Enrolled",
    location: "Rajshahi, Bangladesh",
    note: "Building a strong foundation in science and mathematics alongside self-driven study of software development and computer science.",
  },
];