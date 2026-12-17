export type Track = "product" | "ecosystem";

export interface Experience {
  company: string;
  website?: string;
  type: string;
  role: string;
  duration: string;
  track: Track;
  description: string;
  highlights: string[];
  seniority: "staff" | "senior" | "mid" | "early";
  stack: string[];
  systems: string[];
}

export interface Xray {
  budget: string;
  architecture: string;
  tradeoff: string;
}

export interface Project {
  name: string;
  category: string;
  website: string;
  github?: string;
  description: string;
  tools: string[];
  xray: Xray;
}

export const experiences: Experience[] = [
  {
    company: "RockSteady Technologies",
    website: "https://rocksteady.technology",
    type: "Full-time",
    role: "Senior Frontend Developer",
    duration: "2026",
    track: "product",
    description:
      "Orchestrated the migration of the enterprise codebase from Vuetify 2 to a custom TypeScript-based UI framework, increasing system maintainability by 45% and reducing build-time errors by 60%. Resolved 150+ critical UI/UX bugs through cross-functional collaboration with QA and Design teams, resulting in a 25% increase in user retention and improved product stability. Implemented a phased migration strategy that prioritized critical user flows over a total rewrite, successfully balancing speed-to-market with a 40% reduction in technical debt.",
    highlights: ["Vuetify 2 → TypeScript migration", "150+ UI/UX bugs resolved", "40% technical debt reduction"],
    seniority: "senior",
    stack: ["TypeScript", "Vue.js", "UI Framework"],
    systems: ["Phased migration strategy", "Cross-functional QA collaboration"],
  },
  {
    company: "Goalmatic AI Technologies",
    website: "https://goalmatic.io",
    type: "Full-time",
    role: "Senior Frontend Developer",
    duration: "Oct 2025 — Mar 2026",
    track: "product",
    description:
      "Architected core features for the GoalMatic AI platform using LLM-driven prompts, achieving a 50% faster automated website generation rate for over 10,000 users. Led end-to-end development of an AI-powered financial advisory app, improving data visualisation processing speeds by 35% through optimised real-time engines. Developed a reusable custom component library that reduced the feature development cycle by 30% and ensured 100% design consistency across multiple AI products.",
    highlights: ["50% faster website generation", "35% faster data visualisation", "Reusable component library"],
    seniority: "senior",
    stack: ["LLM", "AI Platform", "Component Library"],
    systems: ["LLM-driven prompts", "Real-time engines"],
  },
  {
    company: "SabInovates Technologies",
    website: "https://sabinovates.com",
    type: "Full-time",
    role: "Backend Developer",
    duration: "Feb 2025 — Jul 2025",
    track: "product",
    description:
      "Developed a scalable REST API with Node.js, NestJS, and MongoDB for Wuluhub, an agro-tech platform in Sierra Leone, improving cross-module communication. Implemented secure multi-role authentication with NestJS Guards and JWT, enhancing platform security. Integrated real-time data tracking and built a dynamic marketplace, enabling seamless transactions and better decision-making for farmers, investors, and buyers. Implemented a secure payment system to drive increased transaction volumes and market accessibility.",
    highlights: ["Scalable REST API", "Multi-role authentication", "Real-time marketplace"],
    seniority: "senior",
    stack: ["Node.js", "NestJS", "MongoDB", "JWT"],
    systems: ["REST API architecture", "Payment system integration"],
  },
  {
    company: "Greep Technologies",
    website: "https://www.greep.io",
    type: "Full-time",
    role: "Frontend Developer",
    duration: "Jun 2024 — Feb 2025",
    track: "product",
    description:
      "Implemented a robust micro-frontend architecture using Vue.js and React.js, which decoupled core services and allowed for independent scaling, resulting in a 20% improvement in application load times. Led the development of applications like Vendors, Customers, Admin apps as well as the GreepPay, and Greep Ambassadors applications, automating essential workflows and boosting operational efficiency. Proactively identify, communicate, and resolve inconsistencies or ambiguities in design specifications, ensuring all UI elements adhere to established design systems and accessibility standards.",
    highlights: ["Micro-frontend architecture", "20% faster load times", "Multiple app development"],
    seniority: "senior",
    stack: ["Vue.js", "React.js", "Micro-frontend", "Tailwind CSS"],
    systems: ["Design system adherence", "Cross-device optimization"],
  },
  {
    company: "FarmMonitor Africa",
    website: "http://www.farmmonitor.africa",
    type: "Full-time",
    role: "Frontend Developer",
    duration: "Aug 2023 — May 2024",
    track: "product",
    description:
      "Worked with a team to upgrade the platform from Nuxt 2 to Nuxt 3, enhancing the user interface and boosting performance. Developed an AI-driven farm monitoring system, enabling farmers to track multiple farms in real time and make quicker, data-backed decisions. Built key features like farm mapping, organisation accounts, and landing pages, expanding platform functionality and supporting new clients.",
    highlights: ["Nuxt 2 → Nuxt 3 upgrade", "AI-driven monitoring", "Farm mapping features"],
    seniority: "mid",
    stack: ["Nuxt 3", "AI", "Real-time tracking"],
    systems: ["Farm monitoring system", "Organization accounts"],
  },
  {
    company: "Home4Im Incorporated",
    type: "Full-time",
    role: "Backend Developer",
    duration: "Apr 2023 — Jan 2024",
    track: "product",
    description:
      "Developed and optimised a REST API with ExpressJS and MongoDB for a migrant-focused application, improving performance with secure authentication and authorisation. Integrated GeoLocation tracking for real-time monitoring, boosting location-based interactions and user engagement among users. Introduced a dynamic reward system, increasing user retention through activity-based points, and encouraging consistent platform use. Implemented real-time communication via WebSockets, enhancing interaction and providing instant updates between users.",
    highlights: ["REST API optimization", "GeoLocation tracking", "Real-time WebSockets"],
    seniority: "mid",
    stack: ["ExpressJS", "MongoDB", "WebSockets", "GeoLocation"],
    systems: ["Reward system", "Real-time communication"],
  },
  {
    company: "TellerOne Technologies",
    website: "http://tellerone.co",
    type: "Contract",
    role: "Frontend Developer",
    duration: "Nov 2023 — Oct 2024",
    track: "product",
    description:
      "Collaborated with the team to transition the platform from Nuxt 2 to Nuxt 3, enhancing the user interface and boosting performance. Implemented complex Figma designs into functional and responsive UIs, ensuring alignment with brand guidelines. Worked with cross-functional teams to maintain platform stability and deliver seamless updates and new features with advanced securities.",
    highlights: ["Nuxt 2 → Nuxt 3 migration", "Figma to UI implementation", "Platform stability"],
    seniority: "mid",
    stack: ["Nuxt 3", "Figma", "Responsive UI"],
    systems: ["Brand guideline alignment", "Cross-functional collaboration"],
  },
  {
    company: "Convexity — CHATS",
    website: "https://chats.cash",
    type: "Contract",
    role: "Junior Developer",
    duration: "Aug 2022 — Dec 2022",
    track: "product",
    description: "Assisted in building and maintaining user interfaces using Vue.js, ensuring responsiveness and smooth user experiences. Collaborated with senior developers to implement new features and optimize existing Vue components.",
    highlights: ["Vue.js UI development", "Component optimization"],
    seniority: "early",
    stack: ["Vue.js", "UI Development"],
    systems: ["Responsive interfaces"],
  },
];

export const projects: Project[] = [
  {
    name: "Badge",
    category: "Hiring Platform",
    website: "https://www.connectwithbadge.com",
    description:
      "Architected and developed the full-stack hiring platform single-handedly using React.js and Nest.js, delivering a seamless end-to-end user experience. Designed intuitive UI/UX flows and interactions from scratch, ensuring a cohesive and user-friendly interface. Engineered the entire backend infrastructure, including secure authentication, scalable system architecture, and streamlined CI/CD deployment pipelines.",
    tools: ["React.js", "Nest.js", "TypeScript", "CI/CD"],
    xray: {
      budget: "~210 kB JS · Lighthouse perf 94",
      architecture: "Next.js App Router + NestJS; JWT access tokens + revocable refresh rotation; CI/CD blue-green rollouts",
      tradeoff: "Monorepo vs split repos — single deployable at team size; migrations use expand-and-contract with lock_timeout guards",
    },
  },
  {
    name: "Elite Wholesalers",
    category: "Full-stack Commerce",
    website: "https://www.elitewholesalers.com.au",
    description:
      "Architected and developed a fullstack e-commerce platform featuring a high-performance storefront with dynamic catalog browsing, multi-step checkout, and real-time customer chat. Built a comprehensive Administrative Control Dashboard with CRUD catalog management, Cloudinary media workflows, order fulfillment tracking, CRM tools, and financial analytics. Engineered scalable backend API infrastructure in NestJS and PostgreSQL with Stripe webhooks, JWT authentication, order state machines, and real-time WebSockets.",
    tools: ["Nuxt", "NestJS", "PostgreSQL", "Stripe", "WebSockets"],
    xray: {
      budget: "~180 kB JS · LCP < 1.8s · zero-downtime deploys",
      architecture: "Nuxt SSR + NestJS modular monolith; Stripe webhooks via HMAC verification, queue ingestion, outbox-emitted events",
      tradeoff: "SSR vs SSG — SSR: dynamic catalogue; webhook ingestion returns 202 fast, workers chunk+embed with DLQ + idempotency keys",
    },
  },
  {
    name: "Mride",
    category: "Ride-hailing",
    website: "https://www.mride.com",
    description: "Designed the landing page for an indigenous, Lagos-based ride-hailing platform, focusing on creating a responsive and locally-tailored user experience.",
    tools: ["Vue.js", "JavaScript", "Tailwind CSS"],
    xray: { budget: "~95 kB JS · Lighthouse a11y 98", architecture: "Vue SSG landing; lazy-loaded media; ETag/stale-while-revalidate edge caching", tradeoff: "Landing-only scope — minimal payload by design; CDN-served static assets" },
  },
  {
    name: "QuickHire",
    category: "Job Platform",
    website: "https://quickhire.vercel.app",
    github: "https://github.com/Realgreat01/quickhire-frontend",
    description:
      "Designed and built the application - fullstack, QuickHire, a comprehensive job platform that connects job seekers with employers. Created a user-friendly profile and resume builder, enabling users to easily craft professional profiles and resumes. Designed an application tracking system, allowing users to monitor job applications in real-time. Built an employer dashboard for managing job postings, reviewing candidate applications, and facilitating communication.",
    tools: ["Vue.js", "Node.js", "Express", "MongoDB"],
    xray: { budget: "~165 kB JS · TTI < 2.5s on 3G", architecture: "Vue SPA + Express/MongoDB; cursor pagination instead of OFFSET; REST contracts validated in CI", tradeoff: "Realtime vs polling — polling won on infra cost; Playwright E2E gates auth + application flows" },
  },
  {
    name: "Henderson & Henderix",
    category: "Real Estate · Mobile",
    website: "https://play.google.com/store/apps/details?id=org.hendersonandhendrix.app",
    description:
      "HnHH is a real-estate platform like Airbnb for Nigerian and UK residents, enabling users to book and manage short-term accommodations easily with a real-time booking system. Built using Quasar and Capacitor, the app functions seamlessly as a web and mobile application, ensuring an optimised user experience across devices.",
    tools: ["Vue.js", "Quasar", "Capacitor", "TypeScript"],
    xray: {
      budget: "~240 kB bundle · cold start < 3s",
      architecture: "Quasar + Capacitor single codebase; real-time booking via Redis locks + SELECT FOR UPDATE SKIP LOCKED semantics",
      tradeoff: "Native vs hybrid — hybrid acceptable; 10-minute seat holds expire via TTL, zero double-booking under k6 spike",
    },
  },
  {
    name: "Didiya",
    category: "Marketplace",
    website: "https://www.mydidiya.com/",
    description: "Didiya connects Quick Service Restaurants (QSRs), agro-food producers, and grocery stores with consumers looking to buy unsold food at discounted prices.",
    tools: ["Nuxt", "TypeScript", "Pinia", "Tailwind CSS"],
    xray: { budget: "~120 kB JS · LCP < 1.4s", architecture: "Nuxt SSG + Pinia; inventory via static regeneration; cache-aside with TTL jitter on hot reads", tradeoff: "SSG vs API-heavy — SSG: hourly freshness; Redis semantic caching for repeat queries" },
  },
  {
    name: "Syntrix",
    category: "Social · Real-time",
    website: "https://syntrix.vercel.app",
    github: "https://github.com/Realgreat01/chat-application-frontend",
    description:
      "Syntrix, a chat application with a modern UI using VueJs and NodeJS, ensuring seamless performance across desktop and mobile. Established real-time messaging with Websockets (Socket.io), enabling instant communication and increasing user engagement by 50%. Integrated content-sharing features allow users to post updates, content, and links for more interactive, multimedia-rich communication.",
    tools: ["Node.js", "Socket.IO", "MongoDB", "Vue.js"],
    xray: { budget: "~150 kB JS · socket reconnect p95 < 1.2s", architecture: "Vue client + Express/Socket.IO; Mongo fan-out; Nginx proxy_buffering off for streaming", tradeoff: "Socket.IO vs raw WS — library won on fallbacks and rooms; structured requestId logs across hops" },
  },
];

export const skillGroups = [
  {
    label: "Core Languages",
    items: [
      { name: "JavaScript", level: 95, icon: "i-logos-javascript" },
      { name: "TypeScript", level: 94, icon: "i-logos-typescript-icon" },
      { name: "Golang", level: 75, icon: "i-devicon-go" },
      { name: "Python", level: 70, icon: "i-logos-python" },
      // { name: "C#", level: 65, icon: "i-logos-c-sharp" },
      { name: "HTML5", level: 95, icon: "i-devicon-html5" },
      { name: "CSS3", level: 95, icon: "i-devicon-css3" },
      { name: "PHP", level: 60, icon: "i-logos-php" },
    ],
  },
  {
    label: "Frontend Ecosystem",
    items: [
      { name: "React.js", level: 90, icon: "i-logos-react" },
      { name: "Vue.js", level: 95, icon: "i-logos-vue" },
      { name: "Next.js", level: 88, icon: "i-logos-nextjs-icon" },
      { name: "Angular", level: 94, icon: "i-logos-angular-icon" },
      { name: "Nuxt.js", level: 92, icon: "i-logos-nuxt-icon" },
      { name: "Quasar", level: 85, icon: "i-devicon-quasar" },
      { name: "TailwindCSS", level: 92, icon: "i-logos-tailwindcss-icon" },
      { name: "SCSS", level: 90, icon: "i-logos-sass" },
      { name: "Redux", level: 85, icon: "i-logos-redux" },
      { name: "Zustand", level: 80, icon: "i-lucide-box" },
      { name: "Pinia", level: 90, icon: "i-logos-pinia" },
      { name: "Framer Motion", level: 85, icon: "i-simple-icons-framer" },
      { name: "Playwright critical-path E2E", level: 86, icon: "i-logos-playwright" },
      { name: "Performance budgets", level: 92, icon: "i-lucide-zap" },
      { name: "OAuth2/OIDC", level: 84, icon: "i-lucide-shield" },
      { name: "Three.js", level: 88, icon: "i-simple-icons-threedotjs" },
      { name: "WebGL", level: 88, icon: "i-devicon-webgl" },
      { name: "GSAP", level: 88, icon: "i-logos-gsap-dark" },
      { name: "Accessibility - (WCAG)", level: 90, icon: "i-lucide-accessibility" },
    ],
  },
  {
    label: "Engineering & DevOps",
    items: [
      { name: "Docker", level: 90, icon: "i-logos-docker-icon" },
      { name: "Git", level: 95, icon: "i-logos-git-icon" },
      { name: "GitHub Actions", level: 85, icon: "i-logos-github-actions" },
      // { name: "Jenkins", level: 75, icon: "i-logos-jenkins" },
      { name: "Playwright", level: 85, icon: "i-logos-playwright" },
      { name: "Cypress", level: 80, icon: "i-logos-cypress-icon" },
      { name: "Prometheus", level: 82, icon: "i-logos-prometheus" },
      { name: "Grafana", level: 82, icon: "i-logos-grafana" },
      { name: "Terraform", level: 80, icon: "i-logos-terraform-icon" },
      { name: "Kubernetes", level: 70, icon: "i-logos-kubernetes" },
      { name: "k6 Load Testing", level: 83, icon: "i-logos-grafana" },
    ],
  },
  {
    label: "Backend & Cloud",
    items: [
      { name: "GoFiber", level: 75, icon: "i-logos-go" },
      { name: "Node.js", level: 90, icon: "i-logos-nodejs" },
      { name: "NestJS", level: 88, icon: "i-logos-nestjs" },
      { name: "ExpressJS", level: 88, icon: "i-thesvg-color-express" },
      { name: "Laravel", level: 70, icon: "i-logos-laravel" },
      { name: "Supabase", level: 75, icon: "i-logos-supabase-icon" },
      { name: "Firebase", level: 80, icon: "i-logos-firebase-icon" },
      { name: "MongoDB", level: 85, icon: "i-logos-mongodb-icon" },
      { name: "PostgreSQL", level: 88, icon: "i-logos-postgresql" },
      { name: "MySQL", level: 88, icon: "i-logos-mysql-icon" },
      { name: "Redis", level: 87, icon: "i-logos-redis" },
      { name: "WebSockets", level: 88, icon: "i-simple-icons-socketdotio" },
    ],
  },
  {
    label: "AI & Agent Systems",
    items: [
      { name: "Production RAG (pgvector)", level: 90, icon: "i-thesvg-pinecone" },
      { name: "Bounded agents + MCP", level: 88, icon: "i-lucide-bot" },
      { name: "LLM evals & golden datasets", level: 86, icon: "i-lucide-flask-conical" },
      { name: "Structured outputs (Zod)", level: 92, icon: "i-lucide-file-code" },
      { name: "SSE streaming", level: 85, icon: "i-lucide-radio" },
      { name: "Langfuse / OTel tracing", level: 84, icon: "i-lucide-activity" },
    ],
  },
  {
    label: "Data & Async Engineering",
    items: [
      { name: "PostgreSQL internals", level: 88, icon: "i-logos-postgresql" },
      { name: "Redis caching & locks", level: 87, icon: "i-logos-redis" },
      { name: "BullMQ / event-driven workers", level: 86, icon: "i-lucide-cpu" },
      { name: "Idempotency keys + outbox", level: 85, icon: "i-lucide-key" },
      { name: "PgBouncer / connection pooling", level: 80, icon: "i-lucide-database" },
      { name: "k6 load & spike testing", level: 83, icon: "i-devicon-k6" },
    ],
  },
  {
    label: "Infrastructure Patterns",
    items: [
      { name: "Multi-stage Docker builds", level: 92, icon: "i-logos-docker-icon" },
      { name: "Docker Compose stacks", level: 90, icon: "i-logos-docker-icon" },
      { name: "CI/CD (blue-green deploys)", level: 88, icon: "i-logos-github-actions" },
      { name: "Terraform / IaC", level: 82, icon: "i-logos-terraform-icon" },
      { name: "Prometheus + Grafana", level: 84, icon: "i-logos-prometheus" },
      // { name: "Chaos testing", level: 82, icon: "i-lucide-zap" },
    ],
  },
];

export const marqueeSkills = ["TypeScript", "Vue", "Nuxt", "React", "Next.js", "NestJS", "Node.js", "PostgreSQL", "Three.js", "WebGL", "GSAP", "Tailwind CSS", "Pinia", "Socket.IO", "Prisma", "LangChain", "Figma", "CI/CD"];

export const stats = [
  { value: 5, suffix: "+", label: "Years shipping production systems" },
  { value: 8, suffix: "+", label: "Companies & organisations served" },
  { value: 20, suffix: "+", label: "Systems engineered end-to-end" },
  { value: 10, suffix: "", label: "AI, fintech & infra systems shipped" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Realgreat01" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samsonikuomenisan" },
  { label: "Email", href: "mailto:samson.ikuomenisan@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/+2347062215229" },
];

export const resumeUrl = "https://docs.google.com/document/d/1z3uvFi0vpAvjmE5xLonME9oJE3Z0azmApXrixaR31PM/edit?usp=sharing";
