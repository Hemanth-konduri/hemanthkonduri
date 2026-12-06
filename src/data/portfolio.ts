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
export type IssuerLogoKey =
  | "aws"
  | "meta"
  | "hackathon"
  | "postman"
  | "cloud"
  | "opensource";

export interface CertificateItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  issuerKey: IssuerLogoKey;
  date: string;
  credentialId: string;
  description: string;
  image: string;
  verifyUrl: string;
  theme: CertificateThemeVariant;
  tiltDeg: number;
  side: "left" | "right";
}

export const SITE_INFO = {
  brandName: "Hemanth",
  title: "Hemanth • Full-Stack Developer & UI Engineer",
  description:
    "3rd-year Computer Science student building full-stack web applications, scalable APIs, and motion-rich interfaces.",
  email: "hemanth.dev@example.com",
  copyright: "©2026",
  locationBadge: "3rd-Year CS Student · Building Worldwide",
  heroHeadlineLine1: "Full-Stack",
  heroHeadlineLine2: "Developer",
  heroSubtext:
    "3rd-year CS student building scalable web apps & motion-driven UI",
  heroRoleCaption: "Developer / UI engineer",
  heroPortrait:
    "https://framerusercontent.com/images/FjHT4pcgeHQXiJWtiHF7nTmlb2E.webp",
  footerPortrait:
    "https://framerusercontent.com/images/IcZHZATtnSoQVRs6mNCkK5ygPk.png?width=584&height=584",
  aboutPortrait:
    "https://framerusercontent.com/images/lzmutSDI70JQrtrihk8ey88zs.jpg?width=1067&height=1600",
  reelVideo:
    "https://framerusercontent.com/assets/nkMLRFn5SpFptEj8CoBM6JrYM34.mp4",
  resumeOrTemplateUrl: "/works",
  socials: [
    { label: "GitHub", short: "GH", href: "https://github.com/" },
    { label: "LinkedIn", short: "IN", href: "https://linkedin.com/" },
    { label: "X", short: "X", href: "https://x.com/" },
  ],
};

export const QUICK_INFO_DATA = {
  intro:
    "3rd-year B.Tech Computer Science student passionate about full-stack engineering, clean architecture, and interactive web motion.",
  services: [
    "Full-Stack Web Apps",
    "Frontend & Motion UI",
    "REST & GraphQL APIs",
    "Database Modeling",
    "Cloud & CI/CD",
    "System Design",
  ],
  tools: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "GSAP",
    "Lenis",
    "Framer Motion",
    "Docker",
    "AWS",
  ],
  worksIndex: [
    { name: "DevFlow Studio", year: "[2026]", href: "/works" },
    { name: "PulseDB Monitor", year: "[2025]", href: "/works" },
    { name: "CampusSync AI", year: "[2025]", href: "/works" },
    { name: "CloudMesh CLI", year: "[2024]", href: "/works" },
  ],
};

export const HOME_HORIZONTAL_WORKS: ShowcaseItem[] = [
  {
    id: "work-1",
    type: "image",
    src: "https://framerusercontent.com/images/IklMuuZoQb7lMAGk9Q3vadE2Lbw.png?width=2731&height=4096",
    alt: "DevFlow interactive workspace UI",
    widthClass: "w-[260px] md:w-[320px]",
    aspectClass: "aspect-[2/3]",
    offsetClass: "mt-0",
  },
  {
    id: "work-2",
    type: "video",
    src: "https://framerusercontent.com/assets/VqdqLMybwzFPePa7dN2k4zp4To.mp4",
    alt: "Motion system & micro-interaction demo",
    widthClass: "w-[320px] md:w-[440px]",
    aspectClass: "aspect-[4/3]",
    offsetClass: "mt-16",
  },
  {
    id: "work-3",
    type: "image",
    src: "https://framerusercontent.com/images/VWJ3RtDDax4VGMq0kt3SJEsDo.webp?width=4016&height=6016",
    alt: "Minimalist visual identity system",
    widthClass: "w-[240px] md:w-[290px]",
    aspectClass: "aspect-[2/3]",
    offsetClass: "-mt-8",
  },
  {
    id: "work-4",
    type: "video",
    src: "https://framerusercontent.com/assets/4Hj42diOmSerwRZbKbPt9v9kdq8.mp4",
    alt: "Full-stack product dashboard animation",
    widthClass: "w-[340px] md:w-[480px]",
    aspectClass: "aspect-[16/10]",
    offsetClass: "mt-8",
  },
  {
    id: "work-7",
    type: "image",
    src: "https://framerusercontent.com/images/sxKqSIqa8G1m6UReiXyzbXcwiLA.jpg?width=2000&height=2666",
    alt: "Mobile-first web app interface",
    widthClass: "w-[270px] md:w-[340px]",
    aspectClass: "aspect-[3/4]",
    offsetClass: "-mt-10",
  },
  {
    id: "work-6",
    type: "image",
    src: "https://framerusercontent.com/images/cCGilJr9mhid0I2gKBqI36owCUM.jpg?width=5760&height=3840",
    alt: "Tablet developer tool mockup",
    widthClass: "w-[330px] md:w-[430px]",
    aspectClass: "aspect-[3/2]",
    offsetClass: "mt-14",
  },
  {
    id: "work-5",
    type: "video",
    src: "https://framerusercontent.com/assets/e9Cqe9ThJUdVFlW38wjlIgYK5U.mp4",
    alt: "Interactive shader and animation study",
    widthClass: "w-[300px] md:w-[380px]",
    aspectClass: "aspect-[4/3]",
    offsetClass: "-mt-6",
  },
  {
    id: "work-8",
    type: "image",
    src: "https://framerusercontent.com/images/UAR4o9epjGDcb82UC27HQs5KdSY.png?width=1600&height=1200",
    alt: "Component architecture overview",
    widthClass: "w-[300px] md:w-[390px]",
    aspectClass: "aspect-[4/3]",
    offsetClass: "mt-10",
  },
  {
    id: "work-9",
    type: "image",
    src: "https://framerusercontent.com/images/QCPDRXKEUobZMEdfKC7BqigiLE.jpg?width=4006&height=6009",
    alt: "Editorial typography exploration",
    widthClass: "w-[230px] md:w-[270px]",
    aspectClass: "aspect-[2/3]",
    offsetClass: "-mt-4",
  },
];

export const WORKS_PROJECTS: ProjectItem[] = [
  {
    id: "project-05",
    slug: "devflow-studio",
    title: "DevFlow Studio",
    role: "Next.js · TypeScript · WebSockets",
    services: ["Full-Stack Engineering", "Realtime UI"],
    locationYear: "Personal Project (2026)",
    description:
      "A collaborative browser IDE and API sandbox built with Next.js, TypeScript, and WebSockets—supporting live multi-cursor editing and instant container previews.",
    liveUrl: "https://devflow-studio.vercel.app",
    coverImage:
      "https://framerusercontent.com/images/mB61Ll4f6TnRfS9cyylojFeA.jpg?width=5304&height=7952",
    coverAlt: "DevFlow Studio collaborative workspace preview.",
    gallery: [
      {
        type: "image",
        src: "https://framerusercontent.com/images/mB61Ll4f6TnRfS9cyylojFeA.jpg?width=5304&height=7952",
        alt: "DevFlow Studio mobile view",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/i9xu4k6yOPrHqvjRJz1I2ZRA1U.jpg",
        alt: "DevFlow Studio workspace spread",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/pkq7VWPPBn9QNCniTOVqVclZ4Rw.jpg",
        alt: "DevFlow Studio component library",
      },
    ],
  },
  {
    id: "project-04",
    slug: "campussync-ai",
    title: "CampusSync AI",
    role: "React · Node.js · PostgreSQL",
    services: ["Backend Architecture", "Frontend Motion"],
    locationYear: "Hackathon Winner (2025)",
    description:
      "Smart campus timetable, study-group matcher, and lecture summarizer built in 36 hours using React, Express, PostgreSQL, and vector search.",
    liveUrl: "https://campussync-ai.vercel.app",
    coverImage:
      "https://framerusercontent.com/images/qft0sNhYNmbcISfBSNVyBg3219M.jpg?width=2000&height=2666",
    coverAlt: "CampusSync AI student platform showcase.",
    gallery: [
      {
        type: "image",
        src: "https://framerusercontent.com/images/qft0sNhYNmbcISfBSNVyBg3219M.jpg?width=2000&height=2666",
        alt: "CampusSync AI cover",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/sxKqSIqa8G1m6UReiXyzbXcwiLA.jpg",
        alt: "CampusSync AI mobile schedules",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/Cq4ZyPGDDYxFn7kQyGBfISJE.jpg",
        alt: "CampusSync AI visual system",
      },
    ],
  },
  {
    id: "project-03",
    slug: "motion-portfolio-engine",
    title: "Motion Portfolio Kit",
    role: "GSAP · Lenis · Framer Motion",
    services: ["Creative Development", "Animation System"],
    locationYear: "Open Source (2025)",
    description:
      "An interactive creative-developer showcase pairing Lenis smooth scrolling, GSAP ScrollTrigger horizontal rails, and accessible Framer Motion transitions.",
    liveUrl: "https://motion-portfolio-kit.vercel.app",
    coverImage:
      "https://framerusercontent.com/images/cqp62wPuBm8NzpnOvVuNdNKJA.jpg?width=2000&height=1585",
    coverAlt: "Motion Portfolio Kit desktop interface.",
    gallery: [
      {
        type: "image",
        src: "https://framerusercontent.com/images/cqp62wPuBm8NzpnOvVuNdNKJA.jpg?width=2000&height=1585",
        alt: "Motion Portfolio Kit cover",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/MlkoFQEY8nDnIcs575LGgyPid8.jpg",
        alt: "Motion Portfolio Kit desktop views",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/RBpI2GzBIcpGpLdrJrDm5iKllh0.webp",
        alt: "Motion Portfolio Kit dark layout",
      },
    ],
  },
  {
    id: "project-02",
    slug: "pulsedb-monitor",
    title: "PulseDB Monitor",
    role: "Go · Redis · Tailwind CSS",
    services: ["Telemetry Engine", "Dashboard UI"],
    locationYear: "Systems Project (2024)",
    description:
      "Lightweight query profiler and latency visualizer for PostgreSQL and Redis clusters, streaming sub-second metrics over Server-Sent Events.",
    liveUrl: "https://pulsedb-monitor.vercel.app",
    coverImage:
      "https://framerusercontent.com/images/ne7BghWd3tNvZWSCwy3fO6JA.jpg?width=4016&height=6016",
    coverAlt: "PulseDB Monitor identity and interface preview.",
    gallery: [
      {
        type: "image",
        src: "https://framerusercontent.com/images/ne7BghWd3tNvZWSCwy3fO6JA.jpg?width=4016&height=6016",
        alt: "PulseDB Monitor branding",
      },
      {
        type: "video",
        src: "https://framerusercontent.com/assets/fWwQCRCAyG0sDfmuWnoMeHmJck.mp4",
        alt: "PulseDB Monitor live stream prototype",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/eICUYjxh7i8NGTON8qLBmGxN8.jpg",
        alt: "PulseDB Monitor UI cards",
      },
    ],
  },
  {
    id: "project-01",
    slug: "cloudmesh-deploy",
    title: "CloudMesh Deploy",
    role: "Docker · AWS · Next.js",
    services: ["Cloud Infrastructure", "CLI & Web Console"],
    locationYear: "Capstone Build (2024)",
    description:
      "Zero-config student deployment console that packages Node and Python microservices into Docker containers and provisions AWS endpoints with live build logs.",
    liveUrl: "https://cloudmesh-deploy.vercel.app",
    credits: "Built as 3rd-Year Cloud Systems Project",
    coverImage:
      "https://framerusercontent.com/images/qvgH8OERZhL7QZzV8cRlny0.jpg?width=8000&height=6000",
    coverAlt: "CloudMesh Deploy platform overview.",
    gallery: [
      {
        type: "image",
        src: "https://framerusercontent.com/images/qvgH8OERZhL7QZzV8cRlny0.jpg?width=8000&height=6000",
        alt: "CloudMesh Deploy cover",
      },
      {
        type: "video",
        src: "https://framerusercontent.com/assets/OXgrWaffxHr4LqSnx1ocNimwPs8.mp4",
        alt: "CloudMesh Deploy pipeline animation",
      },
      {
        type: "image",
        src: "https://framerusercontent.com/images/3VwIVCQF6tfOBn5yrPhYBvtMK0.jpg",
        alt: "CloudMesh Deploy design system",
      },
    ],
  },
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    id: "cert-01",
    number: "01",
    title: "Certificate Title Placeholder",
    issuer: "Issuer Name · Placeholder",
    issuerKey: "aws",
    date: "2026",
    credentialId: "CERT-ID-001",
    description:
      "Replace this placeholder with your real cloud, backend, or systems certification summary and key verified skills.",
    image:
      "https://framerusercontent.com/images/UAR4o9epjGDcb82UC27HQs5KdSY.png?width=1600&height=1200",
    verifyUrl: "https://aws.amazon.com/certification/",
    theme: "lime",
    tiltDeg: -2.6,
    side: "left",
  },
  {
    id: "cert-02",
    number: "02",
    title: "Frontend / UI Specialization",
    issuer: "Course Platform · Placeholder",
    issuerKey: "meta",
    date: "2025",
    credentialId: "CERT-ID-002",
    description:
      "Replace with your verified frontend engineering, React, TypeScript, or UI architecture certificate details.",
    image:
      "https://framerusercontent.com/images/cqp62wPuBm8NzpnOvVuNdNKJA.jpg?width=2000&height=1585",
    verifyUrl: "https://www.coursera.org/",
    theme: "emerald",
    tiltDeg: 2.4,
    side: "right",
  },
  {
    id: "cert-03",
    number: "03",
    title: "Hackathon Finalist / Award",
    issuer: "Event Organizer · Placeholder",
    issuerKey: "hackathon",
    date: "2025",
    credentialId: "CERT-ID-003",
    description:
      "Replace with your real hackathon achievement, team build description, and what problem your solution tackled.",
    image:
      "https://framerusercontent.com/images/qft0sNhYNmbcISfBSNVyBg3219M.jpg?width=2000&height=2666",
    verifyUrl: "https://devfolio.co/",
    theme: "sage",
    tiltDeg: -2.1,
    side: "left",
  },
  {
    id: "cert-04",
    number: "04",
    title: "Database & API Fundamentals",
    issuer: "Academy / Platform · Placeholder",
    issuerKey: "postman",
    date: "2025",
    credentialId: "CERT-ID-004",
    description:
      "Replace with your real SQL, PostgreSQL, REST/GraphQL API, or backend certification details.",
    image:
      "https://framerusercontent.com/images/cCGilJr9mhid0I2gKBqI36owCUM.jpg?width=5760&height=3840",
    verifyUrl: "https://academy.postman.com/",
    theme: "stone",
    tiltDeg: 2.8,
    side: "right",
  },
  {
    id: "cert-05",
    number: "05",
    title: "Cloud / DevOps Foundations",
    issuer: "Cloud Provider · Placeholder",
    issuerKey: "cloud",
    date: "2024",
    credentialId: "CERT-ID-005",
    description:
      "Replace with your real cloud infrastructure, Linux, Docker, or CI/CD credential details.",
    image:
      "https://framerusercontent.com/images/qvgH8OERZhL7QZzV8cRlny0.jpg?width=8000&height=6000",
    verifyUrl: "https://cloud.google.com/certification",
    theme: "lime",
    tiltDeg: -2.4,
    side: "left",
  },
  {
    id: "cert-06",
    number: "06",
    title: "Algorithms & Open Source",
    issuer: "Program / Community · Placeholder",
    issuerKey: "opensource",
    date: "2024",
    credentialId: "CERT-ID-006",
    description:
      "Replace with your real data structures, competitive programming, or open-source contribution certificate.",
    image:
      "https://framerusercontent.com/images/IklMuuZoQb7lMAGk9Q3vadE2Lbw.png?width=2731&height=4096",
    verifyUrl: "https://github.com/",
    theme: "emerald",
    tiltDeg: 2.2,
    side: "right",
  },
];

export const ABOUT_TICKER_ITEMS: TickerItem[] = [
  {
    id: "video-07",
    type: "video",
    src: "https://framerusercontent.com/assets/9YpAT1EwpMeVRY5nuhwGhBKMQig.mp4",
    alt: "Motion showcase 01",
  },
  {
    id: "video-02",
    type: "video",
    src: "https://framerusercontent.com/assets/o4pzqhMsOeiXrdKny9wVutbmGpg.mp4",
    alt: "Motion showcase 02",
  },
  {
    id: "video-01",
    type: "image",
    src: "https://framerusercontent.com/images/PqcaPWYThwqRH8WxbA2IFcYO8PA.jpg?width=5760&height=3840",
    alt: "Web interface build",
  },
  {
    id: "video-08",
    type: "video",
    src: "https://framerusercontent.com/assets/lMqrrdNNnguUzCafF94rwO8E7E.mp4",
    alt: "Motion showcase 04",
  },
  {
    id: "video-03",
    type: "video",
    src: "https://framerusercontent.com/assets/C3hyqtAXTvjiJh9MJABO3w79ik.mp4",
    alt: "Motion showcase 05",
  },
  {
    id: "video-06",
    type: "image",
    src: "https://framerusercontent.com/images/S6gnp1BrOQMsiC1ipJvC8wJlhw.jpg?width=6000&height=4000",
    alt: "Editorial architecture layout",
  },
  {
    id: "video-05",
    type: "image",
    src: "https://framerusercontent.com/images/isrrTlF1IiDA3r8TZI8OnTbo.jpg?width=2000&height=3000",
    alt: "System design mockup",
  },
  {
    id: "video-04",
    type: "video",
    src: "https://framerusercontent.com/assets/mEm01HwcM9yq7P82dFgadhv1fw.mp4",
    alt: "Motion showcase 08",
  },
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
      "I craft fluid, responsive interfaces powered by GSAP, Lenis, and Framer Motion—balancing 60fps performance with expressive visual polish.",
    variant: "framer",
  },
  {
    number: "03",
    title: "Idea to Production",
    description:
      "From hackathon prototypes to containerized cloud deployments on Docker and AWS, I ship reliable software ready for real users.",
    variant: "execution",
  },
];

export const ABOUT_VALUES: string[] = [
  "Strong engineering fundamentals make great design possible.",
  "Clean, readable code is a form of empathy for your future team.",
  "Ship fast, measure performance, and iterate relentlessly.",
  "Always learning—from systems architecture to creative web motion.",
];
