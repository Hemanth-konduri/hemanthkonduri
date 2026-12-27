export interface ShowcaseItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  widthClass: string;
  aspectClass: string;
  offsetClass: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  role: string;
  services: string[];
  locationYear: string;
  description: string;
  liveUrl: string;
  sourceUrl: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  credits?: string;
  coverImage: string;
  coverAlt: string;
  gallery: {
    type: "image" | "video";
    src: string;
    alt: string;
  }[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  variant: "design" | "framer" | "execution";
}

export interface TickerItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
}

export type CertificateThemeVariant = "lime" | "emerald" | "sage" | "stone";

export interface CertificateItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  topic: string;
  description: string;
  theme: CertificateThemeVariant;
  tiltDeg: number;
  side: "left" | "right";
}

const portrait = "/portfolio/images/hemanth-portrait.webp";
export const SITE_INFO = {
  brandName: "Hemanth Konduri",
  title: "Hemanth Konduri • Full-Stack Developer in Rajahmundry",
  description: "Third-year B.Tech CSE student at Godavari Global University in Rajahmundry, India. Available for internships and freelance projects.",
  email: "kondurihemanth62@gmail.com",
  phone: "+91 83285 34576",
  location: "Rajahmundry, Andhra Pradesh, India",
  copyright: "©2026",
  locationBadge: "Rajahmundry, India · Third-year CSE student",
  heroHeadlineLine1: "Full-Stack",
  heroHeadlineLine2: "Developer",
  heroSubtext: "Third-year CSE student building web apps for booking appointments, ordering food and keeping in touch.",
  heroRoleCaption: "Full-stack developer",
  heroPortrait: portrait,
  footerPortrait: portrait,
  aboutPortrait: portrait,
  resumeUrl: "/portfolio/Hemanth_Konduri_Resume-2027.pdf",
  socials: [
    { label: "GitHub", short: "GH", href: "https://github.com/Hemanth-konduri" },
    { label: "LinkedIn", short: "IN", href: "https://www.linkedin.com/in/hemanth-konduri/" },
  ],
};

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "Godavari Global University, Rajahmundry, Andhra Pradesh",
  period: "2024 — Present",
  score: "Third year",
  details: "Currently working on Breev, a messaging app with group chats, polls and voice and video calls.",
};

export const EXPERIENCE = {
  role: "Full Stack Development Intern",
  company: "Cognifyz Technologies",
  period: "April – May 2026 · Remote",
  description: "Developed five full-stack modules with Node.js, Express and PostgreSQL. Secured eight REST API endpoints with JWT authentication and built six responsive pages with client-side and server-side form validation.",
};

export const QUICK_INFO_DATA = {
  intro: SITE_INFO.description,
  services: ["Full-stack web apps", "Responsive interfaces", "REST APIs", "Real-time messaging", "Database design", "Interactive motion"],
  tools: ["React", "Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "Git"],
};

export const WORKS_PROJECTS: ProjectItem[] = [
  {
    "id": "turno",
    "slug": "turno",
    "title": "Turno",
    "role": "full-stack developer",
    "services": [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Socket.IO",
      "GSAP"
    ],
    "locationYear": "2026",
    "summary": "A multi-tenant appointment, live queue and membership platform for service businesses.",
    "description": "Turno powers salons, clinics and gyms with dedicated management portals alongside a consumer discovery and booking experience. Built as a multi-tenant monorepo with PostgreSQL row-level security, real-time queue updates, waitlist offers, custom business subdomains and WebAuthn passkey auth.",
    "challenge": "Local service businesses often juggle disconnected tools for bookings, walk-in queues, staff schedules and payments.",
    "approach": "Architected a Next.js and NestJS monorepo using PostgreSQL 16 RBAC + RLS, pg-boss background jobs, Socket.IO live queues and Razorpay webhooks.",
    "outcome": "Unified tenant-isolated portals and instant consumer booking in one scalable SaaS.",
    "liveUrl": "https://turno-three-ecru.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/turno",
    "credits": "saas platform",
    "coverImage": "/portfolio/images/turno-01-home-1920.webp",
    "coverAlt": "Turno appointment booking homepage",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/turno-01-home-1920.webp",
        "alt": "Turno appointment booking homepage"
      },
      {
        "type": "image",
        "src": "/portfolio/images/turno-02-live-1920.webp",
        "alt": "Turno live queue and wait time"
      },
      {
        "type": "image",
        "src": "/portfolio/images/turno-03-business-1920.webp",
        "alt": "Turno booking and queue management for businesses"
      },
      {
        "type": "image",
        "src": "/portfolio/images/turno-04-tools-1920.webp",
        "alt": "Turno business tools"
      }
    ]
  },
  {
    "id": "qbowl",
    "slug": "qbowl",
    "title": "The Q Bowl",
    "role": "full-stack developer",
    "services": [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Supabase",
      "Leaflet"
    ],
    "locationYear": "2026",
    "summary": "An end-to-end food ordering and meal subscription platform built for a cloud kitchen.",
    "description": "The Q Bowl brings customer ordering, meal subscriptions, delivery partner workflows and kitchen administration into a single platform. Customers browse macro-detailed bowls and pin GPS delivery locations within a 15km Leaflet zone while riders verify handoffs with QR scanning.",
    "challenge": "Single-brand cloud kitchens need custom subscriptions, zone-checked delivery and rider handoff without high marketplace fees.",
    "approach": "Built customer storefronts, delivery partner views and an admin console backed by Drizzle ORM, PostgreSQL, Supabase Storage, Razorpay and QR verification.",
    "outcome": "Streamlined kitchen-to-doorstep operations with real-time order tracking and automated billing.",
    "liveUrl": "https://the-q-bowl-qjcg.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/the-q-bowl",
    "credits": "e-commerce platform",
    "coverImage": "/portfolio/images/qbowl-01-hero-1920.webp",
    "coverAlt": "The Q Bowl homepage",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/qbowl-01-hero-1920.webp",
        "alt": "The Q Bowl homepage"
      },
      {
        "type": "image",
        "src": "/portfolio/images/qbowl-02-storefront-1920.webp",
        "alt": "Online ordering storefront"
      },
      {
        "type": "image",
        "src": "/portfolio/images/qbowl-03-menu-1920.webp",
        "alt": "Food menu and bowl options"
      },
      {
        "type": "image",
        "src": "/portfolio/images/qbowl-04-onboarding-1920.webp",
        "alt": "The Q Bowl onboarding"
      }
    ]
  },
  {
    "id": "breev",
    "slug": "breev",
    "title": "Breev",
    "role": "full-stack developer",
    "services": [
      "React",
      "TypeScript",
      "Socket.IO",
      "Express",
      "PostgreSQL",
      "Capacitor"
    ],
    "locationYear": "2026",
    "summary": "A full-featured messaging app with voice/video calling and digital letters for special people.",
    "description": "Breev combines real-time messaging and group voice/video calls with a personal space to write and send keepsake digital letters. It includes audio noise suppression, call history, push notifications, S3-compatible media storage and native Android/iOS packaging via Capacitor.",
    "challenge": "Everyday chat apps optimize for speed alone and lack a thoughtful way to share meaningful long-form messages alongside live calls.",
    "approach": "Engineered a React, Express and Socket.IO stack with Drizzle ORM, PostgreSQL, Web Audio noise suppression, jsPDF exports and Capacitor v8 mobile targets.",
    "outcome": "Delivers low-latency messaging, clear voice calls and printable keepsake letters across web and mobile.",
    "liveUrl": "https://breev-chat.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/breev",
    "credits": "web & mobile app",
    "coverImage": "/portfolio/images/breev-01-home-1920.webp",
    "coverAlt": "Breev messaging homepage",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/breev-01-home-1920.webp",
        "alt": "Breev messaging homepage"
      },
      {
        "type": "image",
        "src": "/portfolio/images/breev-02-chat-1920.webp",
        "alt": "Breev conversation screen"
      },
      {
        "type": "image",
        "src": "/portfolio/images/breev-03-login-1920.webp",
        "alt": "Breev sign-in screen"
      }
    ]
  },
  {
    "id": "hr-portal",
    "slug": "hr-portal",
    "title": "HR Portal",
    "role": "full-stack developer",
    "services": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express",
      "MySQL",
      "JWT"
    ],
    "locationYear": "2026",
    "summary": "A workspace for attendance, leave requests, payslips and performance reviews.",
    "description": "Employees can check in, request leave and view payslips. Managers can review attendance trends, approve requests and track performance in a separate dashboard. The dashboard images are illustrative mockups with sample data.",
    "challenge": "Employees need access to their own records while managers need a team-wide view of attendance and pending requests.",
    "approach": "Built separate employee and admin views with Next.js and Recharts, backed by an Express API, JWT authentication and MySQL.",
    "outcome": "Visitors can explore both roles using read-only demo accounts without changing employee records.",
    "liveUrl": "https://hr-portal-wvzh.onrender.com/",
    "sourceUrl": "https://github.com/Hemanth-konduri/hr-portal",
    "credits": "HR management platform",
    "coverImage": "/portfolio/images/hr-01-overview-1920.webp",
    "coverAlt": "Overview with sample payroll, attendance and leave charts",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/hr-01-overview-1920.webp",
        "alt": "Overview with sample payroll, attendance and leave charts"
      },
      {
        "type": "image",
        "src": "/portfolio/images/hr-02-attendance-1920.webp",
        "alt": "Attendance dashboard with a sample seven-day trend"
      },
      {
        "type": "image",
        "src": "/portfolio/images/hr-03-performance-1920.webp",
        "alt": "Sample performance reviews and rating distribution"
      },
      {
        "type": "image",
        "src": "/portfolio/images/hr-04-login-1920.webp",
        "alt": "HR Portal sign-in with admin and employee demo options"
      }
    ]
  },
  {
    "id": "awwwards",
    "slug": "awwwards",
    "title": "Zentry Showcase",
    "role": "frontend & motion developer",
    "services": [
      "React",
      "Vite",
      "Tailwind CSS",
      "GSAP",
      "Express",
      "Nodemailer"
    ],
    "locationYear": "2025",
    "summary": "An Awwwards-inspired metagame landing page with scroll-scrubbed video masks and 3D tilt cards.",
    "description": "Inspired by Zentry’s play-economy universe, the site opens with full-viewport hero videos framed inside a scroll-scrubbed polygonal clip-path and a hover-to-cycle mini video preview. Alternating obsidian and lavender sections showcase a 3D perspective bento grid, animated title reveals, a toggleable audio equalizer navbar and a working contact transmission backend.",
    "challenge": "Recreating Awwwards-grade scroll choreography and responsive video transitions without dropping frames.",
    "approach": "Combined React and Tailwind CSS with GSAP ScrollTrigger timelines, mouse-driven 3D BentoTilt cards, custom clip-path masks and an Express/Nodemailer endpoint.",
    "outcome": "Smooth 60fps scroll choreography with interactive audio, live UTC status bar and transmission form.",
    "liveUrl": "https://awwwards-pi-six.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/awwwards",
    "credits": "interactive showcase",
    "coverImage": "/portfolio/images/awwwards-01-hero-1920.webp",
    "coverAlt": "Zentry showcase opening screen",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/awwwards-01-hero-1920.webp",
        "alt": "Zentry showcase opening screen"
      },
      {
        "type": "image",
        "src": "/portfolio/images/awwwards-02-features-1920.webp",
        "alt": "Interactive feature cards"
      },
      {
        "type": "image",
        "src": "/portfolio/images/awwwards-03-story-1920.webp",
        "alt": "Zentry story section"
      },
      {
        "type": "image",
        "src": "/portfolio/images/awwwards-04-footer-1920.webp",
        "alt": "Zentry footer"
      }
    ]
  },
  {
    "id": "expense",
    "slug": "expense",
    "title": "SpendSmart",
    "role": "full-stack developer",
    "services": [
      "HTML",
      "CSS",
      "JavaScript",
      "Express",
      "MongoDB",
      "Mongoose"
    ],
    "locationYear": "2025",
    "summary": "A clean personal expense tracker for logging daily spending and monitoring budgets.",
    "description": "SpendSmart pairs a zero-framework vanilla HTML, CSS and JavaScript interface with a lightweight Express and MongoDB API. Users can record, categorize and review everyday transactions quickly without spreadsheet overhead.",
    "challenge": "Most budgeting tools feel cluttered for quick daily expense logging.",
    "approach": "Built a responsive vanilla JS client connected to a Mongoose-backed Express REST service with CORS and environment configuration.",
    "outcome": "Fast, distraction-free entry and persistent expense history across sessions.",
    "liveUrl": "https://expense-tracker-pi-bay-99.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/expense-tracker",
    "credits": "web app",
    "coverImage": "/portfolio/images/expense-01-dashboard-1920.webp",
    "coverAlt": "SpendSmart expense dashboard",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/expense-01-dashboard-1920.webp",
        "alt": "SpendSmart expense dashboard"
      }
    ]
  },
  {
    "id": "folio",
    "slug": "folio",
    "title": "Hemanth Konduri · Portfolio",
    "role": "designer & developer",
    "services": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Lenis"
    ],
    "locationYear": "2026",
    "summary": "An editorial Swiss-inspired portfolio with deep green surfaces, marquees and an interactive web CV.",
    "description": "Built with Next.js App Router, GSAP ScrollTrigger and Lenis smooth scrolling, this portfolio contrasts warm off-white hero typography with deep forest-green case study bands. It includes filterable project archives, an interactive resume view, proof-of-learning pinboards and a Neon Postgres contact workflow.",
    "challenge": "Balancing expressive motion, oversized editorial typography and structured engineering case studies in one cohesive site.",
    "approach": "Implemented custom Framer Motion and GSAP timelines, Lenis scrolling, Neon serverless Postgres storage and Nodemailer contact handling.",
    "outcome": "Cohesive multi-page developer showcase with smooth transitions and printable resume support.",
    "liveUrl": "https://hemanthkonduri-gules.vercel.app/",
    "sourceUrl": "https://github.com/Hemanth-konduri/hemanthkonduri",
    "credits": "portfolio website",
    "coverImage": "/portfolio/images/old-folio-1920.webp",
    "coverAlt": "Previous portfolio homepage",
    "gallery": [
      {
        "type": "image",
        "src": "/portfolio/images/old-folio-1920.webp",
        "alt": "Previous portfolio homepage"
      }
    ]
  }
];

const offsets = ["mt-0", "mt-16", "-mt-8", "mt-8", "-mt-10", "mt-14", "-mt-6"];
export const HOME_HORIZONTAL_WORKS: ShowcaseItem[] = WORKS_PROJECTS.map((project, i) => ({
  id: project.id,
  type: "image",
  src: project.coverImage,
  alt: project.coverAlt,
  widthClass: i % 2 ? "w-[320px] md:w-[480px]" : "w-[280px] md:w-[390px]",
  aspectClass: i % 2 ? "aspect-[16/9]" : "aspect-[3/2]",
  offsetClass: offsets[i],
}));

export const ABOUT_TICKER_ITEMS: TickerItem[] = HOME_HORIZONTAL_WORKS;
export const CERTIFICATES_LIST: CertificateItem[] = [
  { id: "oracle", number: "01", title: "AI Foundations", issuer: "Oracle", topic: "Artificial intelligence", description: "Foundations of artificial intelligence and machine learning.", theme: "lime", tiltDeg: -2.6, side: "left" },
  { id: "postman", number: "02", title: "API Student Expert", issuer: "Postman", topic: "APIs", description: "Building, sending and testing HTTP requests in Postman.", theme: "emerald", tiltDeg: 2.4, side: "right" },
  { id: "ibm", number: "03", title: "Enterprise Design Thinking Practitioner", issuer: "IBM", topic: "Design thinking", description: "Understanding user needs and testing ideas through prototypes.", theme: "sage", tiltDeg: -2.1, side: "left" },
];

export const ABOUT_CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    title: "Full-Stack Engineering",
    description:
      "I build end-to-end web applications using Next.js, React, TypeScript, Node.js, and PostgreSQL with clean, maintainable architecture.",
    variant: "design",
  },
  {
    number: "02",
    title: "Motion & Interactive UI",
    description:
      "I craft fluid, responsive interfaces powered by GSAP, Lenis, and Framer Motion—with attention to performance and accessibility.",
    variant: "framer",
  },
  {
    number: "03",
    title: "Idea to Production",
    description:
      "I use Git, Docker, Vercel and Render to take web projects from a local prototype to a live application.",
    variant: "execution",
  },
];

export const ABOUT_VALUES: string[] = [
  "Strong engineering fundamentals make great design possible.",
  "Clean, readable code is a form of empathy for your future team.",
  "Ship fast, measure performance, and iterate relentlessly.",
  "Always learning—from systems architecture to creative web motion.",
];
