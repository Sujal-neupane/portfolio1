export type ProjectCategory = "All" | "Web & Frontend" | "Mobile" | "Systems";

export interface ProjectItem {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  timeframe: string;
  accentColor: string;
  categories: Exclude<ProjectCategory, "All">[];
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNotes: {
    overview: string;
    frontendAndUx: string;
    backendAndData: string;
    deploymentAndReliability: string;
    metricsOrOutcome: string;
  };
  repoUrl?: string;
}

export interface RoleSpecialty {
  index: string;
  tag: string;
  title: string;
  accentColor: string;
  summary: string;
  tools: string[];
}

export interface FloatingBadgeCard {
  id: string;
  projectId: string;
  code: string;
  title: string;
  role: string;
  accentColor: string;
  positionClass: string;
  initialRotate: number;
  parallaxSpeed: number;
}

export const PROFILE = {
  name: "Sujal Neupane",
  initials: "SN",
  eyebrow: "Frontend · Full-Stack · Systems · Kathmandu, NP",
  headline: "Ship the craft.",
  subheadline:
    "Computer Science graduate engineering tactile web interfaces, cross-platform Flutter apps, and resilient cloud backends from idea to release.",
  location: "Kathmandu, Nepal",
  coordinates: "27.7172° N, 85.3240° E",
  email: "sujal2005neupane@gmail.com",
  phone: "+977 9765152599",
  github: "https://github.com/Sujal-neupane",
  githubDisplay: "github.com/Sujal-neupane",
  linkedin: "https://www.linkedin.com/in/sujal-neupane1",
  linkedinDisplay: "linkedin.com/in/sujal-neupane1",
  passId: "SN-2026-KTM",
} as const;

export const ROLE_SPECIALTIES: RoleSpecialty[] = [
  {
    index: "01",
    tag: "01. Frontend & UI/UX",
    title: "Web & Frontend Craft",
    accentColor: "#D94E34",
    summary: "Swiss-grid layouts, accessible React & Next.js interfaces, 60fps motion.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    index: "02",
    tag: "02. Full-Stack & APIs",
    title: "Full-Stack & APIs",
    accentColor: "#1D4ED8",
    summary: "Normalized PostgreSQL & MongoDB schemas, JWT auth, RBAC, Clean Arch.",
    tools: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "REST & JWT"],
  },
  {
    index: "03",
    tag: "03. Flutter & Mobile",
    title: "Flutter & Mobile",
    accentColor: "#1E5631",
    summary: "Single-codebase Android & iOS apps with offline-first sync & Google Play releases.",
    tools: ["Flutter", "Dart", "Kotlin", "MVVM", "Firebase"],
  },
  {
    index: "04",
    tag: "04. Cloud & DevOps",
    title: "Cloud & DevOps",
    accentColor: "#D97706",
    summary: "Terraform IaC, Ansible, Kubernetes rolling deploys, Docker & Nginx SSL.",
    tools: ["AWS EC2", "Terraform", "Kubernetes", "Docker", "GitHub Actions"],
  },
];

export const TECH_SPEC_PILLS = [
  { label: "Next.js 15", detail: "App Router, RSC, SSR & Edge performance" },
  { label: "React & TS", detail: "Strict types, accessible state & UI systems" },
  { label: "Flutter & Dart", detail: "Cross-platform Android/iOS + offline-first" },
  { label: "Node / Express", detail: "Versioned REST APIs, JWT & RBAC" },
  { label: "PostgreSQL", detail: "Normalized schemas & tuned multi-table joins" },
  { label: "MongoDB", detail: "Clean/Onion Architecture document models" },
  { label: "Kotlin MVVM", detail: "Native Android with Firestore real-time sync" },
  { label: "Docker & K8s", detail: "Containerized rolling deploys & health probes" },
  { label: "AWS + Nginx", detail: "EC2, Terraform, Ansible & SSL/TLS termination" },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & Frontend",
  "Mobile",
  "Systems",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "path-trekking",
    code: "PRJ-01",
    shortTitle: "PATH",
    title: "PATH · Itinerary & Trekking Planning Web Application",
    subtitle: "Full-Stack Web Platform",
    timeframe: "Feb – Mar 2025",
    accentColor: "#D94E34",
    categories: ["Web & Frontend", "Systems"],
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "JWT", "AWS EC2", "Nginx + SSL"],
    summary:
      "React.js frontend integrated with a Node.js & Express.js REST API, JWT authentication, and a normalized PostgreSQL schema with optimized multi-table joins, deployed on AWS EC2 behind Nginx with SSL.",
    highlights: [
      "Designed a normalized PostgreSQL schema for users, itineraries, and route data with optimized multi-table joins.",
      "Built a Node.js and Express.js REST API with JWT authentication and stateless session handling.",
      "Deployed on AWS EC2 behind an Nginx reverse proxy with SSL/TLS termination and integrated with React.js.",
    ],
    architectureNotes: {
      overview:
        "PATH organizes multi-day trekking routes, trail waypoints, and user-curated itineraries into a responsive web workspace.",
      frontendAndUx:
        "React.js client structured around modular itinerary cards, day-by-day route breakdowns, and zero-shift responsive forms.",
      backendAndData:
        "Express.js REST API backed by normalized PostgreSQL tables; multi-table joins for route segments were indexed for predictable latency.",
      deploymentAndReliability:
        "Hosted on AWS EC2 behind Nginx with SSL/TLS certificates, environment-isolated secrets, and JWT auth.",
      metricsOrOutcome:
        "Delivered end-to-end from relational schema design to SSL-secured production deployment.",
    },
    repoUrl: "https://github.com/Sujal-neupane",
  },
  {
    id: "tapto-shopping",
    code: "PRJ-02",
    shortTitle: "Tapto",
    title: "Tapto · Gesture-Based Cross-Platform Shopping App",
    subtitle: "Flutter Mobile & Clean Architecture API",
    timeframe: "Jan – Mar 2026",
    accentColor: "#1D4ED8",
    categories: ["Mobile", "Web & Frontend"],
    stack: ["Flutter", "Dart", "Next.js", "Express.js", "MongoDB", "Clean/Onion Arch", "JWT"],
    summary:
      "Flutter & Dart mobile client with custom gesture recognition, responsive layouts, and accessible UI components; backed by a RESTful API built with Next.js, Express.js & MongoDB using Clean and Onion Architecture.",
    highlights: [
      "Developed the Flutter & Dart mobile client with custom gesture recognition, responsive layouts, and accessible UI components.",
      "Built the RESTful backend with Next.js, Express.js, and MongoDB using Clean and Onion Architecture.",
      "Implemented JWT authentication, API versioning, and consistent error handling across all endpoints.",
    ],
    architectureNotes: {
      overview:
        "Tapto pairs fluid gesture-driven product browsing on mobile with a strictly decoupled Clean/Onion Architecture backend.",
      frontendAndUx:
        "Flutter & Dart client with custom gesture detectors, adaptive device breakpoints, and semantic accessibility labels.",
      backendAndData:
        "Next.js + Express.js + MongoDB isolating domain entities, use cases, and repository adapters behind versioned endpoints.",
      deploymentAndReliability:
        "Unified error envelope across all endpoints, strict request validation, and JWT verification middleware.",
      metricsOrOutcome:
        "Single-codebase Android and iOS release candidate with cleanly separated domain and presentation layers.",
    },
    repoUrl: "https://github.com/Sujal-neupane",
  },
  {
    id: "field-survey-app",
    code: "PRJ-03",
    shortTitle: "Field Survey App",
    title: "Field Data & Survey App",
    subtitle: "Production Google Play Release",
    timeframe: "Sep 2025 – Present",
    accentColor: "#1E5631",
    categories: ["Mobile"],
    stack: ["Flutter", "Dart", "MVVM", "Offline-First Sync", "REST API", "Google Play"],
    summary:
      "Cross-platform Flutter/Dart app released to Google Play for organizations managing field staff. It supports predefined forms, offline draft saving, and resumable submission on unreliable networks.",
    highlights: [
      "Released a production Android survey and data-collection app to Google Play for organizations managing field staff.",
      "Engineered offline draft persistence and resumable form submissions for low-connectivity field environments.",
      "Structured with MVVM and Clean Architecture, reactive state management, and versioned store releases.",
    ],
    architectureNotes: {
      overview:
        "Designed for field teams operating in low-bandwidth regions who need guaranteed data capture without losing drafts.",
      frontendAndUx:
        "Predefined dynamic form renderer in Flutter with clear validation states, draft indicators, and touch-friendly controls.",
      backendAndData:
        "Local-first persistence queue that syncs completed payloads to REST endpoints once connectivity stabilizes.",
      deploymentAndReliability:
        "Managed versioned Google Play releases, crash-resilient state recovery, and post-launch client iterations.",
      metricsOrOutcome:
        "Shipped and maintained in production on Google Play for active field data collection.",
    },
  },
  {
    id: "cashiq-finance",
    code: "PRJ-04",
    shortTitle: "CashiQ",
    title: "CashiQ · Personal Finance Tracker",
    subtitle: "Native Android (Kotlin + MVVM)",
    timeframe: "2024",
    accentColor: "#D97706",
    categories: ["Mobile"],
    stack: ["Kotlin", "Android", "MVVM", "Firebase Firestore", "Firebase Auth"],
    summary:
      "Native Android application built in Kotlin using MVVM architecture, real-time Firebase Firestore synchronization, and Firebase Authentication.",
    highlights: [
      "Built a native Android app in Kotlin structured cleanly with the MVVM pattern.",
      "Integrated real-time data synchronization through Firebase Firestore.",
      "Implemented secure user onboarding and session persistence via Firebase Authentication.",
    ],
    architectureNotes: {
      overview:
        "CashiQ delivers fast daily expense logging and category tracking on Android with instant cloud backup.",
      frontendAndUx:
        "Native Android views bound to reactive ViewModels so UI state survives configuration changes.",
      backendAndData:
        "Firebase Firestore real-time listeners keep transaction lists synchronized per authenticated user UID.",
      deploymentAndReliability:
        "Clean separation between UI controllers, ViewModels, and repository data sources.",
      metricsOrOutcome:
        "Zero-latency local responsiveness paired with real-time cloud sync across sessions.",
    },
    repoUrl: "https://github.com/Sujal-neupane",
  },
  {
    id: "devops-infra-lab",
    code: "PRJ-05",
    shortTitle: "DevOps Lab",
    title: "DevOps Infrastructure Lab",
    subtitle: "IaC, Kubernetes & CI/CD Pipeline",
    timeframe: "Jan – Apr 2026",
    accentColor: "#141413",
    categories: ["Systems"],
    stack: ["Terraform", "Ansible", "Kubernetes", "Docker", "GitHub Actions", "AWS EC2", "Nginx"],
    summary:
      "Automated cloud infrastructure provisioned on AWS EC2 via Terraform, configured with Ansible, orchestrated via Kubernetes rolling deployments with health checks, GitHub Actions CI/CD, and Nginx SSL reverse proxy.",
    highlights: [
      "Provisioned AWS EC2 infrastructure as code with Terraform and automated repeatable server configuration via Ansible playbooks.",
      "Orchestrated containerized workloads on Kubernetes with rolling deployments and health checks.",
      "Built GitHub Actions pipelines for automated build, test, and deployment behind Nginx with SSL termination.",
    ],
    architectureNotes: {
      overview:
        "A repeatable infrastructure-as-code and delivery blueprint eliminating manual SSH server setup and fragile deploys.",
      frontendAndUx:
        "Deterministic CI status checks, zero-downtime rolling updates, and automated TLS routing.",
      backendAndData:
        "Containerized workloads with readiness and liveness probes ensuring traffic only hits healthy pods.",
      deploymentAndReliability:
        "Terraform provisions AWS EC2 compute & networking, Ansible hardens Linux hosts, and Nginx terminates SSL/TLS.",
      metricsOrOutcome:
        "Eliminated manual deployment steps with version-controlled, repeatable infrastructure.",
    },
    repoUrl: "https://github.com/Sujal-neupane",
  },
];

export const FLOATING_BADGE_CARDS: FloatingBadgeCard[] = [
  {
    id: "card-path",
    projectId: "path-trekking",
    code: "01",
    title: "PATH",
    role: "React · PostgreSQL · EC2",
    accentColor: "#D94E34",
    positionClass: "top-[14%] left-[4%] xl:left-[6%]",
    initialRotate: -5,
    parallaxSpeed: -42,
  },
  {
    id: "card-tapto",
    projectId: "tapto-shopping",
    code: "02",
    title: "Tapto",
    role: "Flutter · Clean Arch API",
    accentColor: "#1D4ED8",
    positionClass: "top-[48%] left-[3%] xl:left-[5%]",
    initialRotate: 4,
    parallaxSpeed: -64,
  },
  {
    id: "card-survey",
    projectId: "field-survey-app",
    code: "03",
    title: "Field Survey App",
    role: "Google Play · Offline-First",
    accentColor: "#1E5631",
    positionClass: "top-[16%] right-[4%] xl:right-[6%]",
    initialRotate: 5,
    parallaxSpeed: -48,
  },
  {
    id: "card-cashiq",
    projectId: "cashiq-finance",
    code: "04",
    title: "CashiQ",
    role: "Kotlin · MVVM · Firestore",
    accentColor: "#D97706",
    positionClass: "top-[46%] right-[3%] xl:right-[5%]",
    initialRotate: -4,
    parallaxSpeed: -72,
  },
  {
    id: "card-devops",
    projectId: "devops-infra-lab",
    code: "05",
    title: "DevOps Lab",
    role: "Terraform · K8s · CI/CD",
    accentColor: "#141413",
    positionClass: "top-[74%] left-[7%] xl:left-[10%]",
    initialRotate: -3,
    parallaxSpeed: -36,
  },
];

export const EXPERIENCE = [
  {
    role: "Freelance Mobile & Full-Stack Developer",
    company: "Self-Employed",
    location: "Kathmandu, Nepal",
    timeframe: "Sep 2025 – Present",
    bullets: [
      "End-to-end delivery from client scoping and timelines to Flutter/Dart, Node.js/Express/Next.js, Docker/GitHub Actions CI/CD, AWS/Linux deployments, and post-launch iterations.",
      "Released a production Android survey and data-collection app to Google Play supporting predefined forms, offline draft saving, and resumable submission on unreliable networks.",
      "Deployed and maintained client services on AWS EC2 and Linux VPS with Nginx reverse proxy, SSL/TLS termination, and low-downtime restarts.",
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: "BSc (Hons) Computing",
    institution: "Coventry University",
    campus: "Softwarica College of IT and E-Commerce, Kathmandu",
    timeframe: "Sep 2023 – Sep 2026",
  },
  {
    degree: "Higher Secondary (Science)",
    institution: "Uniglobe Secondary School and College",
    campus: "Kathmandu, Nepal",
    timeframe: "Apr 2021 – Mar 2023",
  },
] as const;
