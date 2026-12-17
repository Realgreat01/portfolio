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
    duration: "Mar 2026 — Jun 2026",
    description:
      "Engineered AI-native software systems for private equity portfolios: LLM evaluation harnesses with automated regression gates in CI, cloud modernisation across AWS/Cloudflare, and technology due-diligence audits covering EXPLAIN-plan review, connection-pool saturation and cache-invalidation correctness.",
    track: "product",
    highlights: ["LLM evals in CI", "Golden Signals monitoring", "Zero-downtime migrations", "Due-diligence audits"],
    seniority: "senior",
    stack: ["AI eval harnesses", "Prometheus/Grafana", "PostgreSQL internals", "AWS"],
    systems: ["Eval pipelines gating every prompt change", "p95/p99 latency budgets enforced in staging"]
  },
  {
    company: "Goalmatic AI Technologies",
    website: "https://goalmatic.io",
    type: "Full-time",
    role: "Senior Frontend Developer",
    duration: "Oct 2025 — Mar 2026",
    description:
      "Built the production surface of a no-code AI automation platform: bounded agent loops with explicit step limits and tool allowlists, Model Context Protocol (MCP) integrations, Zod-schema-enforced structured outputs, and SSE token streaming behind Nginx with proxy buffering disabled — every LLM call traced with Langfuse and routed through a failover layer across providers.",
    track: "product",
    highlights: ["Bounded agents + MCP", "Structured outputs (Zod)", "SSE streaming", "Multi-provider failover"],
    seniority: "senior",
    stack: ["Agent orchestration", "MCP", "Langfuse tracing", "SSE / streaming"],
    systems: ["Token/cost circuit breakers per tenant", "Semantic caching on repeat queries"]
  },
  {
    company: "Verix Innovations",
    website: "https://www.verixinnovations.com",
    type: "Full-time",
    role: "Lead Developer & Founder",
    duration: "Sep 2025 — Present",
    description:
      "Founded and operate a product studio shipping end-to-end systems: multi-stage Docker builds (non-root, distroless), docker-compose stacks with healthchecks, CI/CD with blue-green rollouts, Terraform-provisioned cloud infra, and RAG-enabled knowledge products with pgvector hybrid search (BM25 + HNSW, reciprocal rank fusion) and inline grounded citations.",
    track: "product",
    highlights: ["Terraform / IaC", "RAG + pgvector hybrid", "Blue-green deploys", "Client architecture (ADRs)"],
    seniority: "staff",
    stack: ["Docker multi-stage", "Terraform", "pgvector HNSW", "BullMQ workers"],
    systems: ["DLQ + exponential backoff on every async pipeline", "Idempotency keys on all webhook ingestion"]
  },
  {
    company: "SabInovates Technologies",
    website: "https://sabinovates.com",
    type: "Full-time",
    role: "Backend Developer",
    duration: "Feb 2025 — Jul 2025",
    description:
      "Backend engineering on AI voice agents (SabiVox) and fintech platforms: event-driven ingestion with BullMQ/Redis workers, HMAC-SHA256 webhook verification with transactional outbox patterns, and idempotent job execution proven by chaos tests that kill workers mid-batch.",
    track: "product",
    highlights: ["Event-driven workers", "Transactional outbox", "HMAC webhook verification", "Chaos-tested idempotency"],
    seniority: "senior",
    stack: ["BullMQ", "Redis Pub/Sub", "Outbox pattern", "HMAC signing"],
    systems: ["Dead Letter Queues with one-click replay", "Distributed locks preventing double-processing"]
  },
  {
    company: "Greep Technologies",
    website: "https://www.greep.io",
    type: "Full-time",
    role: "Frontend Developer",
    duration: "Jun 2024 — Feb 2025",
    description:
      "Frontend architecture for GreepPay borderless payments: money-critical flows covered by Playwright E2E against real Postgres/Redis via Testcontainers, k6 load scripts benchmarking p95 under spike traffic, and cursor-pagination APIs consumed without N+1 or over-fetching.",
    track: "product",
    highlights: ["Playwright critical-path E2E", "k6 load baselines", "Cursor pagination", "Money-critical flows"],
    seniority: "senior",
    stack: ["Playwright", "k6", "Testcontainers", "REST contracts"],
    systems: ["Auth/checkout flows regression-gated before merge", "Latency budgets documented per endpoint"]
  },
  {
    company: "FarmMonitor Africa",
    website: "http://www.farmmonitor.africa",
    type: "Full-time",
    role: "Frontend Developer",
    duration: "Aug 2023 — May 2024",
    description:
      "Agri-finance monitoring dashboards over real-time satellite and field-agent data: Redis cache-aside with TTL jitter to survive stampedes, distributed locks for concurrent farm-record edits, and EXPLAIN-verified composite indexes holding hot query paths under 50ms.",
    track: "product",
    highlights: ["Cache-aside + TTL jitter", "Distributed locks", "Index design (GIN/composite)", "Sub-50ms hot paths"],
    seniority: "mid",
    stack: ["Redis caching", "PostgreSQL indexes", "PgBouncer", "Real-time data"],
    systems: ["Stampede-proof caching under traffic spikes", "Row-level locking on concurrent edits"]
  },
  {
    company: "TellerOne Technologies",
    website: "http://tellerone.co",
    type: "Contract",
    role: "Frontend Developer",
    duration: "Sep 2023 — Jun 2024",
    description:
      "Frontend for CBN-licensed borderless payment rails: OAuth2/OIDC-aware session handling with short-lived access tokens, strict CORS/CSP hardening, and rate-limit-aware UX that degrades cleanly on 429 + Retry-After responses.",
    track: "product",
    highlights: ["OAuth2/OIDC sessions", "CSP/CORS hardening", "429-aware UX", "Payments compliance"],
    seniority: "mid",
    stack: ["OAuth2/OIDC", "Security headers", "Zod validation", "Rate-limit UX"],
    systems: ["Refresh-token rotation handled client-side", "Graceful degradation under throttling"]
  },
  {
    company: "Convexity — CHATS",
    website: "https://chats.cash",
    type: "Contract",
    role: "Frontend Developer",
    duration: "Oct 2022 — Nov 2022",
    description:
      "Blockchain-powered cash-and-voucher aid distribution: verifiable disbursement flows via NFC tap-to-pay, SMS/USSD and mobile apps — idempotent transaction submission so no beneficiary is ever double-paid across unstable networks.",
    track: "product",
    highlights: ["Idempotent submissions", "NFC / USSD rails", "Aid transparency", "Offline-first resilience"],
    seniority: "mid",
    stack: ["Idempotency keys", "Offline-first", "Mobile UX", "Audit trails"],
    systems: ["Duplicate-proof aid disbursement", "Verifiable delivery receipts"]
  },
  {
    company: "Google Africa Developer Scholarship",
    type: "Bootcamp",
    role: "Frontend Development Trainee",
    duration: "Nov 2020 — May 2021",
    description:
      "Front-end specialization with industry mentors — where the professional trajectory began. HTML, CSS, JavaScript and modern web fundamentals, now applied at production scale.",
    track: "ecosystem",
    highlights: ["Mentored", "Web fundamentals"],
    seniority: "early",
    stack: ["JavaScript", "HTML/CSS"],
    systems: []
  },
  {
    company: "UN SDSN Youth — Campus Coordinator",
    website: "https://www.sdgstudents.org",
    type: "Voluntary",
    role: "Campus Coordinator",
    duration: "Aug 2020 — Dec 2022",
    description:
      "Global youth network for sustainable development — youth empowerment, innovation and knowledge exchange across campuses.",
    track: "ecosystem",
    highlights: ["Community leadership", "Sustainability advocacy"],
    seniority: "early",
    stack: [],
    systems: []
  },
  {
    company: "UNESCO SDG4Youth Network",
    website: "https://www.sdgstudents.org",
    type: "Voluntary",
    role: "Network Member",
    duration: "Nov 2021 — Present",
    description:
      "UNESCO-backed global platform (with the UN Secretary-General's Envoy on Youth) advancing Sustainable Development Goal 4 — quality education for all.",
    track: "ecosystem",
    highlights: ["SDG 4 · Quality education"],
    seniority: "early",
    stack: [],
    systems: []
  },
  {
    company: "Flutterwave · Trove · MyStash",
    website: "https://flutterwave.com",
    type: "Voluntary",
    role: "Student Ambassador",
    duration: "Jan 2021 — Jun 2022",
    description:
      "Ambassador for three of Nigeria leading fintechs — customer acquisition, community building and first-hand insight into the Nigerian fintech ecosystem.",
    track: "ecosystem",
    highlights: ["Fintech community", "Customer acquisition"],
    seniority: "early",
    stack: [],
    systems: []
  },
];

export const projects: Project[] = [
  {
    name: "EliteWholesalers",
    category: "Full-stack Commerce",
    website: "https://www.elitewholesalers.com.au",
    description:
      "Architected a full-stack e-commerce platform — high-performance storefront, dynamic catalogue, multi-step checkout and an admin dashboard with CRM, order tracking and financial analytics. Scalable APIs with Stripe webhooks and a zero-downtime Zoho integration.",
    tools: ["Nuxt", "NestJS", "PostgreSQL", "Stripe", "Zoho CRM"],
    xray: { budget: "~180 kB JS · LCP < 1.8s · zero-downtime deploys", architecture: "Nuxt SSR + NestJS modular monolith; Stripe webhooks via HMAC verification, queue ingestion, outbox-emitted events", tradeoff: "SSR vs SSG — SSR: dynamic catalogue; webhook ingestion returns 202 fast, workers chunk+embed with DLQ + idempotency keys" },
  },
  {
    name: "Badge",
    category: "Hiring Platform",
    website: "https://www.connectwithbadge.com",
    description:
      "Architected and built a full-stack hiring platform single-handedly — UI/UX from scratch, secure authentication, scalable backend architecture and streamlined CI/CD pipelines.",
    tools: ["Next.js", "NestJS", "TypeScript", "CI/CD"],
    xray: { budget: "~210 kB JS · Lighthouse perf 94", architecture: "Next.js App Router + NestJS; JWT access tokens + revocable refresh rotation; CI/CD blue-green rollouts", tradeoff: "Monorepo vs split repos — single deployable at team size; migrations use expand-and-contract with lock_timeout guards" },
  },
  {
    name: "QuickHire",
    category: "Job Platform",
    website: "https://quickhire.vercel.app",
    github: "https://github.com/Realgreat01/quickhire-frontend",
    description:
      "Full-stack job platform connecting seekers with employers — profile and résumé builder, real-time application tracking and a dedicated employer dashboard.",
    tools: ["Vue.js", "Node.js", "Express", "MongoDB"],
    xray: { budget: "~165 kB JS · TTI < 2.5s on 3G", architecture: "Vue SPA + Express/MongoDB; cursor pagination instead of OFFSET; REST contracts validated in CI", tradeoff: "Realtime vs polling — polling won on infra cost; Playwright E2E gates auth + application flows" },
  },
  {
    name: "Henderson & Henderix",
    category: "Real Estate · Mobile",
    website:
      "https://play.google.com/store/apps/details?id=org.hendersonandhendrix.app",
    description:
      "An Airbnb-style real-estate platform for Nigeria with a real-time booking system — one codebase shipping seamlessly to web and mobile via Quasar and Capacitor.",
    tools: ["Vue.js", "Quasar", "Capacitor", "TypeScript"],
    xray: { budget: "~240 kB bundle · cold start < 3s", architecture: "Quasar + Capacitor single codebase; real-time booking via Redis locks + SELECT FOR UPDATE SKIP LOCKED semantics", tradeoff: "Native vs hybrid — hybrid acceptable; 10-minute seat holds expire via TTL, zero double-booking under k6 spike" },
  },
  {
    name: "Syntrix",
    category: "Social · Real-time",
    website: "https://staging-buzz-chat.vercel.app",
    github: "https://github.com/Realgreat01/chat-application-frontend",
    description:
      "Full-stack social application with effortless real-time connections — relationships, sharing and live presence powered by Socket.IO.",
    tools: ["Node.js", "Socket.IO", "MongoDB", "Vue.js"],
    xray: { budget: "~150 kB JS · socket reconnect p95 < 1.2s", architecture: "Vue client + Express/Socket.IO; Mongo fan-out; Nginx proxy_buffering off for streaming", tradeoff: "Socket.IO vs raw WS — library won on fallbacks and rooms; structured requestId logs across hops" },
  },
  {
    name: "Didiya",
    category: "Marketplace",
    website: "http://didiya.vercel.app/",
    description:
      "Connects QSRs, agro producers and grocery stores with consumers buying unsold food at discounted prices — reducing waste, one order at a time.",
    tools: ["Nuxt", "TypeScript", "Pinia", "Tailwind CSS"],
    xray: { budget: "~120 kB JS · LCP < 1.4s", architecture: "Nuxt SSG + Pinia; inventory via static regeneration; cache-aside with TTL jitter on hot reads", tradeoff: "SSG vs API-heavy — SSG: hourly freshness; Redis semantic caching for repeat queries" },
  },
  {
    name: "Mride",
    category: "Ride-hailing",
    website: "https://m.mride.org",
    description:
      "Landing experience for an indigenous, Lagos-based ride-hailing platform — highly responsive and locally tailored to its market.",
    tools: ["Vue.js", "JavaScript", "Tailwind CSS"],
    xray: { budget: "~95 kB JS · Lighthouse a11y 98", architecture: "Vue SSG landing; lazy-loaded media; ETag/stale-while-revalidate edge caching", tradeoff: "Landing-only scope — minimal payload by design; CDN-served static assets" },
  },
  {
    name: "Divest",
    category: "Crypto · Fintech",
    website: "https://divest-landing-page.vercel.app",
    description:
      "Landing page for a Nigerian crypto-conversion company — convert crypto to fiat and credit any bank account instantly.",
    tools: ["Vue.js", "TypeScript", "Tailwind CSS"],
    xray: { budget: "~80 kB JS · CLS 0.00", architecture: "Vue + TS SSG; single-purpose conversion landing; CSP + strict headers", tradeoff: "Zero runtime state — every byte intentional; security headers enforced" },
  },
  {
    name: "Job Listing App",
    category: "Open Source",
    website: "https://static-job.vercel.app/",
    github: "https://github.com/Realgreat01/static-job-listings-master",
    description:
      "A data-driven front-end that filters job postings by company and role — a Frontend Mentor challenge mastered end to end.",
    tools: ["HTML", "JavaScript", "JSON", "SCSS"],
    xray: { budget: "~60 kB JS · JSON-only, no framework lock-in", architecture: "Vanilla JS + SCSS; JSON-driven filter state machine; Zod-style schema validation in CI", tradeoff: "Framework-free on purpose — data-handling drill; contract-tested payloads" },
  },
];

export const skillGroups = [
  {
    label: "AI & Agent Systems",
    items: [
      { name: "Production RAG (pgvector hybrid)", level: 90 },
      { name: "Bounded agents + MCP", level: 88 },
      { name: "LLM evals & golden datasets", level: 86 },
      { name: "Structured outputs (Zod/JSON Schema)", level: 92 },
      { name: "SSE streaming + provider failover", level: 85 },
      { name: "Langfuse / OTel tracing", level: 84 },
    ],
  },
  {
    label: "Infrastructure & Reliability",
    items: [
      { name: "Docker multi-stage / distroless", level: 92 },
      { name: "Docker Compose stacks + healthchecks", level: 90 },
      { name: "CI/CD (GitHub Actions, blue-green)", level: 88 },
      { name: "Terraform / IaC", level: 82 },
      { name: "Prometheus + Grafana golden signals", level: 84 },
      { name: "Chaos testing (Testcontainers)", level: 82 },
    ],
  },
  {
    label: "Data & Async Engineering",
    items: [
      { name: "PostgreSQL internals (EXPLAIN, MVCC)", level: 88 },
      { name: "Redis caching, locks, Pub/Sub", level: 87 },
      { name: "BullMQ / event-driven workers", level: 86 },
      { name: "Idempotency keys + outbox pattern", level: 85 },
      { name: "PgBouncer / connection pooling", level: 80 },
      { name: "k6 load & spike testing", level: 83 },
    ],
  },
  {
    label: "Frontend Craft",
    items: [
      { name: "TypeScript across Vue/Nuxt/React", level: 94 },
      { name: "Playwright critical-path E2E", level: 86 },
      { name: "Performance budgets (Core Web Vitals)", level: 92 },
      { name: "OAuth2/OIDC + security headers", level: 84 },
      { name: "Three.js / WebGL / GSAP (when it earns)", level: 88 },
      { name: "Accessibility (WCAG) by default", level: 90 },
    ],
  },
];

export const marqueeSkills = [
  "TypeScript", "Vue", "Nuxt", "React", "Next.js", "NestJS", "Node.js",
  "PostgreSQL", "Three.js", "WebGL", "GSAP", "Tailwind CSS", "Pinia",
  "Socket.IO", "Prisma", "LangChain", "Figma", "CI/CD",
];

export const stats = [
  { value: 6, suffix: "+", label: "Years shipping production systems" },
  { value: 12, suffix: "+", label: "Companies & organisations served" },
  { value: 30, suffix: "+", label: "Systems engineered end-to-end" },
  { value: 12, suffix: "", label: "AI, fintech & infra systems shipped" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/Realgreat01" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samsonikuomenisan" },
  { label: "Email", href: "mailto:samson.ikuomenisan@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/+2347062215229" },
];

export const resumeUrl =
  "https://docs.google.com/document/d/1z3uvFi0vpAvjmE5xLonME9oJE3Z0azmApXrixaR31PM/edit?usp=sharing";
