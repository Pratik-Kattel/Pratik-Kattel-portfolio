export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  period: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  isPromotion?: boolean;
  promotionNote?: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "Mobile" | "Full-Stack" | "AI & Systems" | "Web";
  tags: string[];
  metrics?: string;
  github?: string;
  live?: string;
  featured?: boolean;
  image?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number;
    highlight?: boolean;
    yearsOrProjects?: string;
  }[];
}

export interface JobTarget {
  title: string;
  level: string;
  type: string[];
  location: string;
  summary: string;
  readiness: "Immediate" | "2 Weeks Notice";
  topSkills: string[];
}

export interface CuratedJob {
  id: string;
  role: string;
  companyType: string;
  location: string;
  type: "Remote" | "Hybrid" | "On-site";
  category: "Flutter" | "Full-Stack" | "Mobile" | "Leadership";
  salaryRange?: string;
  tags: string[];
  searchLink: string;
  platform: string;
}

export const PERSONAL_INFO = {
  name: "Pratik Kattel",
  shortName: "Pratik",
  headline: "Chief Administrative Officer & Full Stack Engineer | Flutter & Django Specialist",
  subheadline: "Building high-performance cross-platform mobile apps, scalable backend systems, and leading tech operations from Kathmandu, Nepal to global clients.",
  currentRole: "Chief Administrative Officer (CAO)",
  currentCompany: "Tech Trendo",
  location: "Kathmandu, Nepal",
  availability: "Actively Considering High-Impact Roles & Remote Opportunities",
  isAvailableForHire: true,
  email: "kattelpratik007@gmail.com",
  phone: "+977 9827388429",
  whatsapp: "https://wa.me/9779827388429",
  github: "https://github.com/Pratik-Kattel",
  linkedin: "https://linkedin.com/in/pratik-kattel",
  cvUrl: "/cv/Pratik_Kattel_CV.pdf",
  bio: "Pratik Kattel is a versatile software engineer and executive leader based in Nepal. Currently serving as Chief Administrative Officer (CAO) at Tech Trendo after rapid promotions from Full Stack Engineer and Flutter Developer Intern, Pratik bridges high-level technical architecture with operational leadership. Specialized in Flutter cross-platform mobile engineering, Django & Node.js scalable backends, and modern Next.js/React web applications.",
  stats: [
    { label: "Current Position", value: "CAO @ Tech Trendo" },
    { label: "Internal Promotions", value: "2x Rapid Advance" },
    { label: "Production Apps", value: "5+ Shipped" },
    { label: "Core Specialties", value: "Flutter & Full-Stack" },
  ],
};

export const WORK_EXPERIENCES: WorkExperienceItem[] = [
  {
    id: "tech-trendo-cao",
    role: "Chief Administrative Officer (CAO)",
    company: "Tech Trendo",
    type: "Full-time",
    period: "Oct 2026 — Present",
    duration: "Present · 2 mos",
    location: "Asia · On-site",
    isCurrent: true,
    isPromotion: true,
    promotionNote: "Promoted from Full Stack Engineer to CAO, taking on broader leadership responsibilities in administration, operations, and organizational coordination.",
    summary: "Steering executive administration, operational workflows, and organizational coordination across cross-functional engineering teams.",
    highlights: [
      "Leading technical and operational administration to align organizational objectives with engineering delivery.",
      "Optimizing cross-departmental coordination, improving sprint velocity, task tracking, and team collaboration.",
      "Spearheading strategic governance, operational roadmaps, and client project fulfillment.",
      "Overseeing technology adoption standards, code quality frameworks, and engineering talent coordination."
    ],
    skills: ["Strategic Leadership", "Operational Management", "Organizational Coordination", "Cross-Functional Leadership", "Engineering Governance", "Project Roadmap Execution"]
  },
  {
    id: "tech-trendo-fullstack",
    role: "Full Stack Engineer",
    company: "Tech Trendo",
    type: "Full-time",
    period: "Sep 2026 — Oct 2026",
    duration: "2 mos",
    location: "Asia · On-site",
    isPromotion: true,
    promotionNote: "Promoted from Flutter Developer Intern following standout delivery on client mobile apps and backend integrations.",
    summary: "Developed and maintained full-stack applications, APIs, databases, and user interfaces.",
    highlights: [
      "Engineered end-to-end full stack web and mobile solutions using Flutter, Django, and Node.js.",
      "Architected secure RESTful APIs, microservices, and database models with PostgreSQL and MongoDB.",
      "Implemented robust user authentication, payment and notification integrations, and caching layers.",
      "Collaborated across UI/UX and backend lifecycles to guarantee responsive, high-uptime delivery."
    ],
    skills: ["Flutter", "Django", "Python", "Node.js", "PostgreSQL", "MongoDB", "REST APIs", "Full Stack Development"]
  },
  {
    id: "tech-trendo-intern",
    role: "Flutter Developer",
    company: "Tech Trendo",
    type: "Internship",
    period: "Jun 2026 — Sep 2026",
    duration: "4 mos",
    location: "Asia · On-site",
    summary: "Mobile Application Development",
    highlights: [
      "Developed responsive, feature-rich cross-platform mobile apps for Android and iOS using Flutter and Dart.",
      "Implemented complex UI designs with state management, animations, and API consumption.",
      "Participated in agile code reviews, bug fixing, and continuous integration workflows.",
      "Consistently exceeded delivery targets leading directly to a full-time promotion."
    ],
    skills: ["Flutter", "Dart", "Mobile Application Development", "State Management", "REST API Integration", "UI/UX Implementation", "Git"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bolchal",
    title: "BolChal AI",
    tagline: "Intelligent conversational chatbot built with Flutter and Google Gemini API",
    description: "BolChal is a modern conversational chatbot built using Flutter and powered by the Google Gemini API. Features real-time streaming replies, intelligent contextual memory, and a clean interface tailored for natural Nepali and global conversations.",
    category: "AI & Systems",
    tags: ["Flutter", "Gemini API", "Dart", "State Management", "AI"],
    metrics: "Real-time AI Chatbot",
    github: "https://github.com/Pratik-Kattel",
    featured: true,
  },
  {
    id: "learn-loop",
    title: "Learn Loop Platform",
    tagline: "Full-stack learning & student empowerment ecosystem",
    description: "LearnLoop is a production-ready full-stack learning platform designed to streamline student curriculum and assignments. Built with Flutter on mobile and Node.js + Express backend with MongoDB, featuring JWT auth, OTP email verification via NodeMailer, and complete CRUD workflows.",
    category: "Full-Stack",
    tags: ["Flutter", "Node.js", "Express", "MongoDB", "JWT Auth", "REST API"],
    metrics: "Secure Full-Stack LMS",
    github: "https://github.com/Pratik-Kattel",
    featured: true,
  },
  {
    id: "gharkhoj",
    title: "GharKhoj App",
    tagline: "Smart property discovery & real estate platform for Nepal",
    description: "A comprehensive property finder application tailored for Nepal. Features interactive Google Maps integration, radius search, price & location filtering, direct owner communication, and verified property listing management.",
    category: "Mobile",
    tags: ["Flutter", "Google Maps", "Geolocation", "Dart", "Real Estate"],
    metrics: "Map-Integrated Mobile App",
    github: "https://github.com/Pratik-Kattel",
    featured: true,
  },
  {
    id: "facebook-clone",
    title: "Social Connect (Facebook Clone)",
    tagline: "Full-stack social networking application with feeds & auth",
    description: "A full-featured social media platform modeled after modern social feeds. Includes user registration, secure session management, multimedia post creation, like/comment threads, and a responsive Flutter UI backed by Node.js and MongoDB.",
    category: "Full-Stack",
    tags: ["Flutter", "Node.js", "MongoDB", "Express", "REST API"],
    metrics: "End-to-end Social App",
    github: "https://github.com/Pratik-Kattel",
    featured: false,
  },
  {
    id: "trendo-admin-ops",
    title: "Tech Trendo Operations Hub",
    tagline: "Administrative workflows and internal coordination tool",
    description: "Administrative dashboard designed to unify project assignments, internal coordination, and milestone tracking. Built with Django backend and responsive web views, delivering fast data visualization for executive oversight.",
    category: "Full-Stack",
    tags: ["Django", "Python", "PostgreSQL", "REST APIs", "Operations"],
    metrics: "Executive Operations Tool",
    github: "https://github.com/Pratik-Kattel",
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Mobile App Development",
    description: "Cross-platform iOS & Android engineering with high frame rates and native fidelity.",
    skills: [
      { name: "Flutter", level: 95, highlight: true, yearsOrProjects: "Primary Stack" },
      { name: "Dart", level: 92, highlight: true, yearsOrProjects: "Advanced" },
      { name: "State Management (Provider/Bloc/Riverpod)", level: 90, highlight: true },
      { name: "REST API & WebSocket Integration", level: 92 },
      { name: "Google Maps & Geolocation", level: 88 },
      { name: "Mobile UI/UX Design & Animations", level: 89 },
    ],
  },
  {
    title: "Backend & Full-Stack Systems",
    description: "Scalable APIs, database architectures, authentication systems, and cloud integration.",
    skills: [
      { name: "Django & Python", level: 86, highlight: true, yearsOrProjects: "Production Exp" },
      { name: "Node.js & Express", level: 88, highlight: true, yearsOrProjects: "Production Exp" },
      { name: "PostgreSQL", level: 82, highlight: true },
      { name: "MongoDB", level: 85 },
      { name: "JWT Auth & Security", level: 88 },
      { name: "RESTful API Architecture", level: 92 },
    ],
  },
  {
    title: "Frontend & Web Technologies",
    description: "Modern, responsive, SEO-optimized web frontends with fluid interaction.",
    skills: [
      { name: "TypeScript", level: 85, highlight: true },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "React & Next.js", level: 84, highlight: true },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5 / Semantic SEO", level: 95 },
    ],
  },
  {
    title: "Executive Leadership & Operations",
    description: "Coordination, administrative governance, and bridging engineering with business.",
    skills: [
      { name: "Chief Administrative Officer (CAO) Operations", level: 90, highlight: true },
      { name: "Cross-Functional Team Leadership", level: 88 },
      { name: "Project Roadmap & Sprint Execution", level: 87 },
      { name: "Resource & Organizational Coordination", level: 89 },
      { name: "Engineering Culture & Mentorship", level: 85 },
    ],
  },
  {
    title: "DevOps, Tools & AI",
    description: "Development productivity, version control, automated deployments, and AI integrations.",
    skills: [
      { name: "Git & GitHub Workflows", level: 90, highlight: true },
      { name: "Docker & Containerization", level: 75 },
      { name: "Google Gemini API / LLM Integrations", level: 88, highlight: true },
      { name: "Postman / API Testing", level: 90 },
      { name: "CI/CD & Cloud Deployment", level: 78 },
    ],
  },
];

export const TARGET_JOB_ROLES: JobTarget[] = [
  {
    title: "Senior Flutter Developer / Mobile Engineer",
    level: "Mid to Senior Level",
    type: ["Full-time", "Contract", "Remote Worldwide"],
    location: "Remote (Global) / Kathmandu (Hybrid or On-site)",
    summary: "Building performant, pixel-perfect iOS & Android mobile applications with clean architecture, robust state management, and seamless backend API integration.",
    readiness: "Immediate",
    topSkills: ["Flutter", "Dart", "State Management", "REST APIs", "Mobile Architecture", "Firebase/Cloud"],
  },
  {
    title: "Full Stack Engineer (Flutter + Django / Node.js)",
    level: "Mid to Senior Level",
    type: ["Full-time", "Remote Worldwide"],
    location: "Remote (Worldwide) / Relocation Considered",
    summary: "Architecting end-to-end products: from intuitive client-facing mobile/web apps to high-throughput backend APIs, database models, and deployment pipelines.",
    readiness: "Immediate",
    topSkills: ["Flutter", "Django", "Node.js", "Python", "PostgreSQL", "Next.js", "Docker"],
  },
  {
    title: "Engineering Lead / Chief Administrative Officer (CAO)",
    level: "Lead / Executive Management",
    type: ["Full-time", "Executive Contract"],
    location: "Remote / Asia / Hybrid",
    summary: "Bridging technical execution with operational governance, streamlining cross-team workflows, and coordinating organizational strategy with engineering delivery.",
    readiness: "Immediate",
    topSkills: ["Operations Management", "Team Leadership", "Strategic Planning", "Full-Stack Governance", "Project Delivery"],
  },
];

export const CURATED_JOB_PORTALS = [
  {
    name: "LinkedIn Jobs (Flutter & Full-Stack)",
    description: "Search open Flutter, Django, and Full-Stack jobs worldwide or in Asia on LinkedIn.",
    url: "https://www.linkedin.com/jobs/search/?keywords=Flutter%20Developer%20OR%20Full%20Stack%20Engineer&location=Remote",
    badge: "Most Popular",
    color: "from-blue-600 to-cyan-600",
  },
  {
    name: "RemoteOK (Global Remote Tech)",
    description: "Explore 100% remote developer jobs with global hiring and competitive USD salaries.",
    url: "https://remoteok.com/remote-flutter-jobs",
    badge: "100% Remote",
    color: "from-emerald-600 to-teal-600",
  },
  {
    name: "Wellfound / AngelList Startups",
    description: "Join high-growth startups hiring Flutter and Full-Stack engineers with equity and flexibility.",
    url: "https://wellfound.com/jobs?role=Software+Engineer&keyword=Flutter",
    badge: "Startups",
    color: "from-purple-600 to-indigo-600",
  },
  {
    name: "We Work Remotely",
    description: "The world's largest remote work community for full-stack and mobile developers.",
    url: "https://weworkremotely.com/categories/remote-programming-jobs",
    badge: "Remote Tech",
    color: "from-amber-600 to-orange-600",
  },
  {
    name: "Y Combinator Work at a Startup",
    description: "Browse roles at top YC-backed companies seeking versatile engineers and technical leads.",
    url: "https://www.workatastartup.com/jobs",
    badge: "YC Backed",
    color: "from-red-600 to-rose-600",
  },
  {
    name: "Nepal Tech Jobs & Local Opportunities",
    description: "Discover tech opportunities in Nepal's emerging tech ecosystem and IT hubs.",
    url: "https://www.linkedin.com/jobs/search/?keywords=Flutter%20Developer&location=Nepal",
    badge: "Nepal & Asia",
    color: "from-sky-600 to-blue-700",
  },
];

export const SAMPLE_LIVE_TECH_JOBS: CuratedJob[] = [
  {
    id: "job-1",
    role: "Senior Flutter Developer (Mobile App)",
    companyType: "Fast-Growing Global Fintech",
    location: "100% Remote (Worldwide)",
    type: "Remote",
    category: "Flutter",
    salaryRange: "$65,000 — $110,000 / yr",
    tags: ["Flutter", "Dart", "State Management", "Fintech", "CI/CD"],
    platform: "RemoteOK",
    searchLink: "https://remoteok.com/remote-flutter-jobs",
  },
  {
    id: "job-2",
    role: "Full Stack Engineer (Django + Mobile)",
    companyType: "AI HealthTech Startup",
    location: "Remote / Hybrid (US / Asia)",
    type: "Remote",
    category: "Full-Stack",
    salaryRange: "$70,000 — $120,000 / yr",
    tags: ["Django", "Python", "Flutter", "PostgreSQL", "REST API"],
    platform: "Wellfound",
    searchLink: "https://wellfound.com/jobs?keyword=Django+Flutter",
  },
  {
    id: "job-3",
    role: "Mobile App Engineer (Flutter & Cloud)",
    companyType: "E-Commerce SaaS Ecosystem",
    location: "Remote (Asia / Europe Friendly)",
    type: "Remote",
    category: "Mobile",
    salaryRange: "$50,000 — $85,000 / yr",
    tags: ["Flutter", "Google Maps", "Firebase", "Node.js"],
    platform: "LinkedIn",
    searchLink: "https://www.linkedin.com/jobs/search/?keywords=Flutter%20Developer%20Remote",
  },
  {
    id: "job-4",
    role: "Technical Operations Manager / Lead Engineer",
    companyType: "Cross-Border Technology Consultancy",
    location: "Remote / Nepal / Asia",
    type: "Hybrid",
    category: "Leadership",
    salaryRange: "Competitive + Leadership Equity",
    tags: ["Team Leadership", "Operations", "Full-Stack", "Project Roadmaps"],
    platform: "LinkedIn",
    searchLink: "https://www.linkedin.com/jobs/search/?keywords=Technical%20Operations%20Manager%20Remote",
  },
  {
    id: "job-5",
    role: "Full Stack Developer (Node.js + React/Next.js)",
    companyType: "Next-Gen EdTech Platform",
    location: "100% Remote",
    type: "Remote",
    category: "Full-Stack",
    salaryRange: "$60,000 — $95,000 / yr",
    tags: ["Node.js", "Express", "Next.js", "MongoDB", "TypeScript"],
    platform: "WeWorkRemotely",
    searchLink: "https://weworkremotely.com/categories/remote-programming-jobs",
  },
];
