export interface NavLink {
  label: string;
  href: string;
}

export interface StudioPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface EnginePanel {
  id: "client-builds" | "in-house-lab";
  eyebrow: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  stackTags: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface BuildScenario {
  id: string;
  pillLabel: string;
  title: string;
  approach: string;
  architectureFocus: string[];
  timeline: string;
  recommendedService: string;
  recommendedTimeline: string;
}

export interface PipelineStep {
  id: string;
  number: string;
  label: string;
  freelancerIncluded: boolean;
  libreamHighlight: boolean;
  caption: string;
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  metricTag: string;
  description: string;
}

export interface ServiceTechLayer {
  layer: string;
  stack: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  summary: string;
  deliverables: string[];
  techArchitecture: ServiceTechLayer[];
  idealFor: string;
  typicalTimeline: string;
  image: string;
  imageAlt: string;
}

export interface ScopeFeature {
  id: string;
  label: string;
  description: string;
  weeksMin: number;
  weeksMax: number;
  sprints: number;
}

export interface LabMilestone {
  label: string;
  state: "done" | "next";
}

export interface LabTool {
  id: string;
  label: string;
  badge: string;
  focusArea: string;
  summary: string;
  architectureNote: string;
  milestones: LabMilestone[];
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  stageKind: "wireframe" | "prototype" | "architecture" | "launch";
  summary: string;
  duration: string;
  deliverables: string[];
  clientInvolvement: string;
  stageArtifacts: string[];
  image: string;
  imageAlt: string;
}

export interface BuildNoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BuildNote {
  id: string;
  title: string;
  category: "Product" | "Design" | "Engineering";
  readTime: string;
  excerpt: string;
  tldr: string[];
  image: string;
  imageAlt: string;
  intro: string;
  sections: BuildNoteSection[];
  takeaway: string;
}

export interface StackSkill {
  id: string;
  label: string;
  category: string;
  matchesRoleIds: string[];
}

export interface TeamRole {
  id: string;
  title: string;
  department: string;
  engagement: string;
  location: string;
  summary: string;
  coreStack: string[];
  ownership: string[];
}

export const SITE_META = {
  name: "Libream",
  title: "Libream — Production Software Engineering & Cloud Product Lab",
  description:
    "Libream engineers production web platforms, cross-platform mobile apps, and AI-enabled cloud systems—while crafting our own lightweight SaaS tools in-house.",
  tagline: "Production software for businesses. Cloud tools crafted in our lab.",
  copyright: "© 2026 Libream. All rights reserved.",
  logoSrc: "/images/libream-logo.png",
  iconSrc: "/images/libream-mark.png",
  primaryCtaLabel: "Scope a Build",
  email: "hello@libream.com",
  location: "India • Working Worldwide",
  responseTime: "Within 24 hours",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Why Us", href: "/why-us" },
  { label: "Services", href: "/services" },
  { label: "Our Lab", href: "/our-lab" },
  { label: "Process", href: "/process" },
  { label: "Build Notes", href: "/build-notes" },
  { label: "Build With Us", href: "/build-with-us" },
];

export const HOME_STUDIO_PHOTOS: StudioPhoto[] = [
  {
    id: "collab",
    src: "/images/team-collab.jpg",
    alt: "Two Libream engineers pairing on application architecture and TypeScript modules",
    caption: "Direct pair-engineering on architecture, APIs, and schema design.",
  },
  {
    id: "mobile",
    src: "/images/team-mobile.jpg",
    alt: "Product designer and mobile engineer validating cross-platform touch interactions on hardware",
    caption: "Hardware-tested UI transitions and responsive states before staging.",
  },
  {
    id: "dashboard",
    src: "/images/team-dashboard.jpg",
    alt: "Engineer profiling cloud analytics telemetry and frontend performance at a studio workstation",
    caption: "Low-latency cloud dashboards profiled for real production workloads.",
  },
];

export const HOME_CONTENT = {
  hero: {
    headline: "Software That Ships. Cloud Tools in the Making.",
    subtitle:
      "Libream engineers resilient Next.js platforms, cross-platform mobile apps, and automated cloud backends—while developing our own practical SaaS tools in-house.",
    primaryCta: { label: "Scope a Build", href: "/contact" },
    secondaryCta: { label: "Explore Services", href: "/services" },
    videoSrc: "/media/libream-hero.mp4",
  },
  engines: [
    {
      id: "client-builds",
      eyebrow: "Engine 01 • Client Engineering",
      title: "Client Builds",
      tagline: "End-to-end product architecture, UI engineering, and cloud launch.",
      summary:
        "Partner directly with senior builders to ship type-safe web apps, internal operational portals, mobile builds, and AI-assisted API pipelines without agency handoff friction.",
      deliverables: [
        "Production Next.js, TypeScript, and PostgreSQL architectures",
        "RBAC authentication, Stripe/Razorpay billing, and webhook orchestration",
        "Automated CI/CD preview links, telemetry, and post-launch SLA support",
      ],
      stackTags: ["Next.js", "TypeScript", "PostgreSQL", "React Native"],
      ctaLabel: "Explore All 6 Services",
      ctaHref: "/services",
      image: "/images/studio-ai-pipeline.jpg",
      imageAlt: "Software engineer building production cloud interfaces in sunlit studio",
    },
    {
      id: "in-house-lab",
      eyebrow: "Engine 02 • Internal R&D",
      title: "In-House Lab",
      tagline: "Lightweight, sub-second cloud utilities crafted from real studio friction.",
      summary:
        "Alongside client work, we dedicate engineering cycles to building our own focused cloud software—clean tools engineered for speed, clarity, and everyday operational reliability.",
      deliverables: [
        "Local-first responsiveness backed by durable cloud synchronization",
        "Minimal surface area with keyboard-driven workflows and zero bloat",
        "Private beta cohorts opening directly to early access waitlist members",
      ],
      stackTags: ["Edge Runtime", "Realtime Sync", "Minimal UI", "Private Beta"],
      ctaLabel: "Step Inside Our Lab",
      ctaHref: "/our-lab",
      image: "/images/lab-tool-1.jpg",
      imageAlt: "Minimalist frosted glass studio composition representing Libream in-house cloud tools",
    },
  ] as EnginePanel[],
  scenarios: [
    {
      id: "launch-mvp",
      pillLabel: "Launch an MVP fast",
      title: "Focused v1 SaaS Architecture Ready for Real Customers",
      approach:
        "We isolate the single core user loop, pair clean relational data modeling with managed auth and Stripe/Razorpay billing, and ship weekly live staging builds until production launch.",
      architectureFocus: [
        "Next.js App Router + strict TypeScript API contracts",
        "Multi-tenant PostgreSQL schema & role-based permissions",
        "Zero-downtime Vercel/cloud deployment with error monitoring",
      ],
      timeline: "4–6 Weeks • 4 Weekly Sprints",
      recommendedService: "SaaS Products & MVPs",
      recommendedTimeline: "1–2 Months",
    },
    {
      id: "replace-spreadsheets",
      pillLabel: "Replace messy spreadsheets",
      title: "Custom Internal Operations & Branded Client Portals",
      approach:
        "We migrate brittle spreadsheets and manual chat approvals into a fast, role-gated web portal with structured validation, audit trails, instant filtering, and automated PDF/CSV reporting.",
      architectureFocus: [
        "Server-paginated data tables & real-time status pipelines",
        "Granular staff/client RBAC and immutable activity logs",
        "Automated email/Slack notifications on state transitions",
      ],
      timeline: "3–5 Weeks • 3 Weekly Sprints",
      recommendedService: "Internal Ops & Custom Portals",
      recommendedTimeline: "2–4 Weeks",
    },
    {
      id: "add-ai-workflow",
      pillLabel: "Add AI to our workflow",
      title: "Production AI Pipelines & Deterministic API Orchestration",
      approach:
        "Instead of fragile chat widgets, we wire structured LLM extraction, smart document routing, and idempotent CRM/payment webhooks backed by queued retries and full observability.",
      architectureFocus: [
        "Typed JSON-schema AI extraction with human-in-the-loop review",
        "Webhook ingestion, background queues, and exponential backoff",
        "Strict API key isolation, rate limiting, and latency logging",
      ],
      timeline: "2–4 Weeks • 2–3 Sprints",
      recommendedService: "AI Workflows & API Automation",
      recommendedTimeline: "2–4 Weeks",
    },
    {
      id: "fix-slow-app",
      pillLabel: "Fix a slow existing app",
      title: "Performance Audits, Bottleneck Removal & Modern Refactoring",
      approach:
        "We profile database N+1 queries, bloated client bundles, and fragile legacy endpoints—shipping measurable Core Web Vitals gains and stability fixes incrementally with zero forced downtime.",
      architectureFocus: [
        "SQL indexing, query profiling, and edge/CDN caching strategy",
        "Incremental TypeScript migration and component tree slimming",
        "Automated regression checks & real-user telemetry alerts",
      ],
      timeline: "2–5 Weeks • Incremental Rollout",
      recommendedService: "App Rescue & Speed Upgrades",
      recommendedTimeline: "2–4 Weeks",
    },
  ] as BuildScenario[],
  marqueePractices: [
    "Weekly Demo Builds",
    "Clean TypeScript & APIs",
    "Zero-Downtime Deploys",
    "Direct Builder Access",
    "End-to-End CI/CD Pipelines",
    "Strict Schema Validation",
    "Core Web Vitals Tuned",
    "Automated Cloud Backups",
  ],
};

export const WHY_US_CONTENT = {
  eyebrow: "Why Libream",
  heading: "Closing the Production Handoff Gap",
  subheading:
    "Pushing code to a repository is only half the engineering lifecycle. Toggle the simulator below to inspect where typical freelance delivery stops—and where Libream owns production reliability.",
  pipeline: [
    {
      id: "idea",
      number: "01",
      label: "Idea",
      freelancerIncluded: true,
      libreamHighlight: false,
      caption: "Technical scoping & data modeling",
    },
    {
      id: "design",
      number: "02",
      label: "Design",
      freelancerIncluded: true,
      libreamHighlight: false,
      caption: "Design tokens & responsive flows",
    },
    {
      id: "code",
      number: "03",
      label: "Code",
      freelancerIncluded: true,
      libreamHighlight: false,
      caption: "Typed frontend & cloud APIs",
    },
    {
      id: "launch",
      number: "04",
      label: "Launch",
      freelancerIncluded: false,
      libreamHighlight: true,
      caption: "CI/CD, SSL, QA & Core Web Vitals",
    },
    {
      id: "scale",
      number: "05",
      label: "Scale",
      freelancerIncluded: false,
      libreamHighlight: true,
      caption: "Backups, telemetry & iterations",
    },
  ] as PipelineStep[],
  simulator: {
    freelancer: {
      id: "freelancer" as const,
      label: "Typical Freelancer",
      statusText: "Stops at Step 03 (Code) — Handoff Gap Exposed",
      headline: "Unhosted Source Files & Unowned Edge Cases",
      summary:
        "Delivery ends at a Git push or zip archive. Hosting configuration, SSL renewals, mobile breakpoints, database backups, and post-launch regressions are left to the client.",
      items: [
        {
          area: "Deployment & Hosting",
          detail: "Raw repository handoff without production CI/CD or staging environments.",
        },
        {
          area: "Security & Auth Hygiene",
          detail: "Minimal validation, unhardened routes, and manual secret handling.",
        },
        {
          area: "Performance & Mobile QA",
          detail: "Uncompressed assets, unindexed queries, and untested mobile states.",
        },
        {
          area: "Post-Launch Continuity",
          detail: "No telemetry alerts, backup schedule, or predictable maintenance path.",
        },
      ],
    },
    libream: {
      id: "libream" as const,
      label: "Libream Standard",
      statusText: "Full Pipeline Illuminated — Idea Through Scale",
      headline: "Production-Hardened Architecture & Ongoing Ownership",
      summary:
        "We take accountability beyond merge day: automated cloud rollouts, database backups, Core Web Vitals profiling, security hardening, and calm iterative releases.",
      items: [
        {
          area: "Zero-Downtime CI/CD",
          detail: "Automated preview branches, clean environment isolation, and instant rollbacks.",
        },
        {
          area: "Security & RBAC Hardening",
          detail: "Encrypted sessions, strict input schemas, rate limiting, and least-privilege access.",
        },
        {
          area: "Core Web Vitals & Backups",
          detail: "Indexed PostgreSQL queries, edge caching, and scheduled point-in-time recovery.",
        },
        {
          area: "Continuous Engineering Care",
          detail: "Error tracking, dependency security patches, and steady feature sprints.",
        },
      ],
    },
  },
  craftPhotos: [
    {
      id: "why-arch",
      src: "/images/why-us.jpg",
      alt: "Minimalist studio workstation focused on architecture and disciplined delivery",
      caption: "Explicit domain boundaries mapped before sprint one begins.",
    },
    {
      id: "why-launch",
      src: "/images/connect-studio.jpg",
      alt: "Bright architectural engineering studio prepared for reliable production rollouts",
      caption: "Cross-device launch verification across real desktop and mobile networks.",
    },
  ] as StudioPhoto[],
  principles: [
    {
      number: "01",
      title: "Architecture Before Sprint One",
      metricTag: "RFC & Schema First",
      description:
        "We specify data models, API boundaries, and edge cases up front so implementation stays clean and timelines stay predictable.",
    },
    {
      number: "02",
      title: "Design & Code in One Loop",
      metricTag: "Shared Tokens",
      description:
        "Designers and engineers collaborate directly inside the component system—preventing drift between prototypes and shipped pixels.",
    },
    {
      number: "03",
      title: "Observable, Boringly Reliable Stacks",
      metricTag: "Type-Safe Core",
      description:
        "Strict TypeScript, normalized relational databases, and structured logging keep systems effortless to debug and extend.",
    },
    {
      number: "04",
      title: "Accountability Past Launch Day",
      metricTag: "Post-Deploy Care",
      description:
        "We monitor live rollouts, optimize real production bottlenecks, and remain available for ongoing product evolution.",
    },
  ] as EngineeringPrinciple[],
};

export const SERVICES_CONTENT = {
  eyebrow: "Engineering Services",
  heading: "Production Blueprints & Sprint Estimation",
  subheading:
    "Inspect business outcomes and technical architecture across all six service tracks, then estimate your module timeline before scoping a build.",
  items: [
    {
      id: "saas-products-mvps",
      number: "01",
      title: "SaaS Products & MVPs",
      shortDescription:
        "Full subscription web apps with auth, billing, roles, and admin dashboards.",
      summary:
        "Ship a multi-tenant web application engineered for real paying customers—complete with clean onboarding, metered or tiered billing, admin telemetry, and production cloud deployment.",
      deliverables: [
        "Multi-tenant RBAC authentication, SSO-ready sessions, and team invites",
        "Stripe or Razorpay subscriptions, webhook syncing, and billing portals",
        "Fast interactive customer dashboards and internal operator controls",
        "Automated staging environments, database migrations, and daily backups",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "Next.js App Router • React 19 • TypeScript • Tailwind CSS",
          detail: "Server Components for sub-second initial paint paired with fluid client state.",
        },
        {
          layer: "Auth & Security",
          stack: "OAuth / Passkeys • RBAC Middleware • Zod Validation",
          detail: "Tenant-scoped session verification and strict schema validation on every mutation.",
        },
        {
          layer: "Database & APIs",
          stack: "PostgreSQL • Prisma / Drizzle ORM • Typed REST / RPC",
          detail: "Normalized relational schema with indexed lookups and idempotent billing webhooks.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "Vercel / AWS • GitHub Actions • Automated Backups",
          detail: "Zero-downtime preview deployments, error tracking, and structured logs.",
        },
      ],
      idealFor:
        "Founders shipping a commercial v1 SaaS product or product teams spinning up a new cloud line.",
      typicalTimeline: "4 – 8 weeks",
      image: "/images/team-dashboard.jpg",
      imageAlt: "Engineer crafting multi-tenant SaaS interfaces at a sunlit studio workstation",
    },
    {
      id: "internal-ops-portals",
      number: "02",
      title: "Internal Ops & Custom Portals",
      shortDescription:
        "Replace manual spreadsheets with fast internal tools and client portals.",
      summary:
        "Eliminate operational bottlenecks caused by fragmented spreadsheets and manual emails. We engineer tailored internal dashboards and branded client portals built around your exact domain rules.",
      deliverables: [
        "Server-paginated tables, faceted search, and keyboard-fast data entry",
        "Branded client portals for milestones, invoices, and secure document exchange",
        "Immutable audit trails, granular staff permissions, and PDF/CSV exports",
        "Responsive layouts built for office desktops and field mobile screens",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "Next.js • TanStack Table • Optimistic Mutations",
          detail: "Snappy filterable views and instant inline state updates for power users.",
        },
        {
          layer: "Auth & Security",
          stack: "Role-Based Access Control • Signed File URLs • Audit Logs",
          detail: "Department-level permissions and traceable record history for compliance.",
        },
        {
          layer: "Database & APIs",
          stack: "PostgreSQL • Background Workers • S3 Object Storage",
          detail: "Transactional workflows, bulk import/export pipelines, and secure file storage.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "Private Cloud Hosting • Automated Daily Snapshots",
          detail: "Reliable internal uptime with staging approvals before rolling updates.",
        },
      ],
      idealFor:
        "Operations, logistics, finance, and service businesses outgrowing spreadsheets and generic CRMs.",
      typicalTimeline: "3 – 6 weeks",
      image: "/images/team-collab.jpg",
      imageAlt: "Two engineers collaborating on internal operations dashboards and client portals",
    },
    {
      id: "ai-workflows-automation",
      number: "03",
      title: "AI Workflows & API Automation",
      shortDescription:
        "Connect payment gateways, CRMs, and smart AI assistants into daily operations.",
      summary:
        "Turn repetitive manual processing into reliable background automation. We build typed API bridges, webhook orchestrators, and deterministic AI workflows that plug straight into your stack.",
      deliverables: [
        "Bi-directional API syncs across CRMs, ERPs, accounting, and payment gateways",
        "Structured AI pipelines for document parsing, triage, semantic search, and summaries",
        "Durable job queues with dead-letter handling, retries, and alert hooks",
        "Rate-limit guarding, secret vaulting, and payload schema enforcement",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "Review Queues • Live Pipeline Monitor • Human-in-the-Loop UI",
          detail: "Clean operator dashboards to inspect automated runs and approve edge cases.",
        },
        {
          layer: "Auth & Security",
          stack: "HMAC Webhook Signatures • Scoped Tokens • PII Redaction",
          detail: "Cryptographic verification on inbound webhooks and strict key isolation.",
        },
        {
          layer: "Database & APIs",
          stack: "Node / Python Workers • Vector / SQL Hybrid • Queue Engine",
          detail: "Idempotent execution, structured LLM JSON outputs, and persistent run logs.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "Serverless / Container Workers • Latency & Cost Telemetry",
          detail: "Real-time failure notifications, token cost tracking, and replay controls.",
        },
      ],
      idealFor:
        "Teams burning hours weekly on manual data reconciliation, inbox routing, or document processing.",
      typicalTimeline: "2 – 4 weeks",
      image: "/images/studio-ai-pipeline.jpg",
      imageAlt: "Minimalist engineering desk representing clean API and AI workflow orchestration",
    },
    {
      id: "cross-platform-mobile",
      number: "04",
      title: "Cross-Platform Mobile Apps",
      shortDescription:
        "Smooth iOS and Android apps synced in real time with cloud backends.",
      summary:
        "Deliver fluid 60fps mobile software across iOS and Android from one unified TypeScript codebase—engineered with offline resilience, real-time sync, push notifications, and guided store releases.",
      deliverables: [
        "Unified iOS & Android application with native gestures and smooth transitions",
        "Real-time cloud API sync, local caching, and push notification pipelines",
        "Physical hardware QA across screen sizes and constrained network conditions",
        "App Store Connect & Google Play Console build packaging and review support",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "React Native / Expo • Reanimated • Native Navigation",
          detail: "Hardware-accelerated animations and platform-idiomatic touch controls.",
        },
        {
          layer: "Auth & Security",
          stack: "Biometric Unlock • Keychain / Keystore • Refresh Tokens",
          detail: "Secure on-device token storage and seamless session persistence.",
        },
        {
          layer: "Database & APIs",
          stack: "Typed REST / WebSockets • Local Cache • Push Services",
          detail: "Optimistic offline writes that reconcile cleanly when connectivity returns.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "EAS Build Pipelines • OTA Updates • Crash Telemetry",
          detail: "Automated TestFlight / internal beta tracks and instant crash diagnostics.",
        },
      ],
      idealFor:
        "Businesses putting customer bookings, field workflows, or consumer tools directly on phones.",
      typicalTimeline: "6 – 10 weeks",
      image: "/images/services-studio.jpg",
      imageAlt: "Minimalist studio smartphone and laptop setup for cross-platform mobile builds",
    },
    {
      id: "app-rescue-speed",
      number: "05",
      title: "App Rescue & Speed Upgrades",
      shortDescription:
        "Refactor slow, outdated apps into fast, modern software without downtime.",
      summary:
        "Stabilize sluggish legacy software or stalled handoffs without starting from scratch. We run deep performance diagnostics, untangle fragile state, index slow queries, and modernize UI incrementally.",
      deliverables: [
        "End-to-end codebase, Core Web Vitals, bundle, and SQL query audit",
        "Targeted architectural refactor shipped behind safe feature flags",
        "Dependency security remediation and automated regression smoke tests",
        "Clean architecture documentation for smooth future engineering velocity",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "Bundle Splitting • React Server Rendering • Modern Design Tokens",
          detail: "Eliminate render waterfalls, layout shift (CLS), and oversized JS payloads.",
        },
        {
          layer: "Auth & Security",
          stack: "Vulnerability Patching • Header Hardening • Session Cleanup",
          detail: "Close exposed endpoints, outdated packages, and leaky client state.",
        },
        {
          layer: "Database & APIs",
          stack: "Query Plan Analysis • Composite Indexes • Redis / Edge Caching",
          detail: "Resolve N+1 loops and drop p95 API latency from seconds to milliseconds.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "Canary Releases • APM Profiling • Error Budgets",
          detail: "Verify measurable before/after metrics with zero disruption to active users.",
        },
      ],
      idealFor:
        "Teams slowed down by sluggish load times, recurring production bugs, or an unfinished previous build.",
      typicalTimeline: "2 – 5 weeks",
      image: "/images/why-us.jpg",
      imageAlt: "Quiet studio engineering workstation focused on code auditing and performance tuning",
    },
    {
      id: "dedicated-product-squad",
      number: "06",
      title: "Dedicated Product Squad",
      shortDescription:
        "Ongoing monthly design, engineering, and feature releases.",
      summary:
        "Maintain relentless product velocity every month without the overhead of building an internal department prematurely. You get cohesive UI design, full-stack engineering, and production stewardship in one cadence.",
      deliverables: [
        "Predictable weekly sprint releases aligned directly to your product roadmap",
        "Unified product design, frontend, backend, and mobile coverage",
        "Proactive dependency updates, uptime oversight, and performance tuning",
        "Direct async communication and live weekly demos with your builders",
      ],
      techArchitecture: [
        {
          layer: "Frontend & UI",
          stack: "Living Component Library • Accessible UI Evolution",
          detail: "Consistent visual quality across every new feature shipped each month.",
        },
        {
          layer: "Auth & Security",
          stack: "Continuous Patching • Quarterly Security Reviews",
          detail: "Keep frameworks, permissions, and third-party SDKs continuously current.",
        },
        {
          layer: "Database & APIs",
          stack: "Zero-Downtime Migrations • Scalable API Expansion",
          detail: "Evolve schemas and integrations safely alongside live customer traffic.",
        },
        {
          layer: "Cloud & CI/CD",
          stack: "Weekly Release Trains • Automated Preview Environments",
          detail: "Every pull request ships with an isolated preview URL for fast review.",
        },
      ],
      idealFor:
        "Funded startups and operating businesses with a live platform evolving week over week.",
      typicalTimeline: "Ongoing monthly cadence",
      image: "/images/team-mobile.jpg",
      imageAlt: "Product engineers and designer reviewing sprint deliverables together",
    },
  ] as ServiceItem[],
  scopeEstimator: {
    heading: "Interactive Sprint Estimator",
    subheading:
      "Toggle the modules your build requires to calculate a live sprint and duration estimate—then push your configuration straight into our scoping brief.",
    features: [
      {
        id: "web-app",
        label: "Web App",
        description: "Next.js application, RBAC auth & core workflows",
        weeksMin: 2,
        weeksMax: 3,
        sprints: 2,
      },
      {
        id: "mobile-app",
        label: "Mobile App",
        description: "Cross-platform iOS & Android synced to cloud APIs",
        weeksMin: 3,
        weeksMax: 5,
        sprints: 3,
      },
      {
        id: "payments",
        label: "Payments",
        description: "Stripe / Razorpay subscriptions, invoices & webhooks",
        weeksMin: 1,
        weeksMax: 1,
        sprints: 1,
      },
      {
        id: "ai-api",
        label: "AI / API",
        description: "CRM/ERP orchestration or structured AI extraction",
        weeksMin: 1,
        weeksMax: 2,
        sprints: 1,
      },
      {
        id: "admin-panel",
        label: "Admin Panel",
        description: "Operator views, audit logs, exports & role controls",
        weeksMin: 1,
        weeksMax: 2,
        sprints: 1,
      },
    ] as ScopeFeature[],
  },
};

export const LAB_CONTENT = {
  eyebrow: "Behind the Curtain",
  heading: "Our In-House Software Lab",
  subheading:
    "Alongside client engineering, Libream builds its own suite of practical cloud apps in-house. We are in active early development—no inflated metrics or fake ratings, just disciplined engineering toward tools we use ourselves every day.",
  tools: [
    {
      id: "lab-cloud-01",
      label: "Upcoming Libream Cloud Tool — 01",
      badge: "In Progress",
      focusArea: "Sub-Second Daily Workspace",
      summary:
        "A keyboard-first browser workspace consolidating daily engineering notes, crisp handoff checklists, and priority focus into a single low-latency surface.",
      architectureNote:
        "Built on edge-cached sync primitives and optimistic local writes so interactions feel instantaneous.",
      milestones: [
        { label: "Architecture", state: "done" },
        { label: "Core Engine", state: "done" },
        { label: "Private Beta", state: "next" },
      ],
      capabilities: [
        "Instant command-palette capture with zero page reloads",
        "Structured daily briefs designed for small product teams",
        "Private beta rolling out directly to early waitlist signups",
      ],
      image: "/images/lab-tool-1.jpg",
      imageAlt: "Minimalist frosted glass study representing Libream upcoming cloud workspace utility",
    },
    {
      id: "lab-cloud-02",
      label: "Upcoming Libream Cloud Tool — 02",
      badge: "In Progress",
      focusArea: "Client & Delivery Clarity",
      summary:
        "A lightweight cloud tracker for milestones, recurring deliverables, and one-click client sign-offs without bloated enterprise project management overhead.",
      architectureNote:
        "Engineered around shareable read/approve tokens, automated milestone webhooks, and clean audit history.",
      milestones: [
        { label: "Architecture", state: "done" },
        { label: "Core Engine", state: "done" },
        { label: "Private Beta", state: "next" },
      ],
      capabilities: [
        "Clean client-facing milestone timelines without login friction",
        "Quiet automated reminders replacing scattered status emails",
        "Shaped directly by our own studio delivery workflow",
      ],
      image: "/images/lab-tool-2.jpg",
      imageAlt: "Precision aluminum scale and optical prism study representing cloud operations tooling",
    },
  ] as LabTool[],
  waitlist: {
    title: "Request Private Beta Access",
    subtitle:
      "Leave your email and we will send a single private invite as soon as our first Libream cloud tools open for early testing.",
    placeholder: "you@company.com",
    buttonLabel: "Join Waitlist",
  },
};

export const PROCESS_CONTENT = {
  eyebrow: "Engineering Process",
  heading: "Scroll-Driven Delivery Roadmap",
  subheading:
    "Four tightly sequenced phases engineered to eliminate ambiguity, surface working software every week, and guarantee clean production launches.",
  steps: [
    {
      number: "01",
      title: "Plan",
      stageKind: "wireframe",
      summary:
        "Lock technical scope, map critical user journeys, and define database schemas and sprint milestones before writing production code.",
      duration: "Week 1",
      deliverables: [
        "Written v1 functional specification & out-of-scope guardrails",
        "Entity-relationship schema & API boundary RFC",
        "Transparent milestone schedule with weekly demo dates",
      ],
      clientInvolvement: "Kickoff architecture session + async spec sign-off",
      stageArtifacts: [
        "Scope Matrix & v1 Cutline",
        "PostgreSQL Entity Map",
        "Sprint Milestone Calendar",
      ],
      image: "/images/process-craft.jpg",
      imageAlt: "Overhead studio view of clean wireframe sketches and silver laptop",
    },
    {
      number: "02",
      title: "Design",
      stageKind: "prototype",
      summary:
        "Craft responsive layouts, geometric typographic hierarchy, and clickable interactive flows validated across desktop and mobile before build locks in.",
      duration: "Weeks 1 – 2",
      deliverables: [
        "Responsive screen flows covering desktop, tablet, and mobile",
        "Design system tokens (type scale, spacing, interactive states)",
        "Clickable prototype reviewed directly with stakeholders",
      ],
      clientInvolvement: "Interactive flow walkthrough & component refinement",
      stageArtifacts: [
        "Interactive Screen Flows",
        "Tokenized Component Spec",
        "Empty, Loading & Error States",
      ],
      image: "/images/team-mobile.jpg",
      imageAlt: "Designer and mobile developer inspecting responsive screen flows on hardware",
    },
    {
      number: "03",
      title: "Build",
      stageKind: "architecture",
      summary:
        "Engineer strict TypeScript frontend modules, cloud APIs, authentication, and third-party integrations inside weekly sprint cycles with live preview links.",
      duration: "Weeks 2 – 6+",
      deliverables: [
        "Weekly live staging URLs deployed automatically via CI/CD",
        "End-to-end type-safe APIs, RBAC auth, and payment hooks",
        "Automated linting, type checks, and Core Web Vitals profiling",
      ],
      clientInvolvement: "Weekly live preview review & sprint prioritization",
      stageArtifacts: [
        "Typed Frontend & API Layer",
        "Automated Preview Deploys",
        "Integration & Edge-Case Tests",
      ],
      image: "/images/studio-ai-pipeline.jpg",
      imageAlt: "Engineer implementing typed APIs and cloud infrastructure in sunlit loft studio",
    },
    {
      number: "04",
      title: "Launch",
      stageKind: "launch",
      summary:
        "Execute zero-downtime production rollout with custom domains, SSL, automated backups, telemetry alerts, and post-launch engineering care.",
      duration: "Launch & Scale",
      deliverables: [
        "Production cloud provisioning, DNS/SSL, and automated backups",
        "Cross-browser, mobile hardware, and security header QA sign-off",
        "Error monitoring, runbook docs, and optional monthly squad care",
      ],
      clientInvolvement: "Production launch sign-off & telemetry walkthrough",
      stageArtifacts: [
        "Zero-Downtime Production Cutover",
        "Backup & Alert Verification",
        "Post-Launch Iteration Roadmap",
      ],
      image: "/images/team-dashboard.jpg",
      imageAlt: "Engineer verifying live cloud performance and deployment telemetry",
    },
  ] as ProcessStep[],
};

export const BUILD_NOTES_CONTENT = {
  eyebrow: "Build Notes",
  heading: "Engineering & Product Notes",
  subheading:
    "Concise, field-tested notes on scoping v1 architectures, building calm user interfaces, and maintaining dependable production stacks.",
  categories: ["All", "Product", "Engineering", "Design"] as const,
  notes: [
    {
      id: "scope-first-mvp",
      title: "How We Scope a First MVP Without Wasting Budget",
      category: "Product",
      readTime: "3 min read",
      excerpt:
        "First versions stall when secondary ideas bloat sprint one. Here is how we isolate the core product loop and protect your runway.",
      tldr: [
        "Anchor v1 around one complete end-to-end user workflow—defer secondary toggles to Phase 2.",
        "Attach explicit sprint effort to every feature so scope trade-offs stay objective.",
        "Use managed auth, billing, and email primitives so engineering focuses strictly on core differentiation.",
      ],
      image: "/images/note-mvp.jpg",
      imageAlt: "Minimalist ordered white architectural cards symbolizing disciplined MVP scoping",
      intro:
        "When founders bring a new product concept to Libream, the initial backlog is almost always three times larger than what version one truly needs. Tightening scope early is not about cutting quality—it is about putting resilient software in front of real users before runway runs thin.",
      sections: [
        {
          heading: "Isolate one complete value loop",
          paragraphs: [
            "Every durable product solves one urgent workflow end to end. For a booking platform, that loop is discovery, slot reservation, and confirmed payment. For an internal ops portal, it is structured intake, status routing, and clear reporting.",
            "Before designing preference panels, referral engines, or multi-theme switches, we engineer that primary path cleanly from first visit to completed outcome. Everything else belongs in a prioritized Phase 2 queue.",
          ],
        },
        {
          heading: "Price every scope addition in sprint days",
          paragraphs: [
            "Feature creep thrives when ideas feel cost-free in a doc. During technical scoping, we attach concrete engineering effort to each module so decisions remain grounded.",
          ],
          bullets: [
            "Leverage proven cloud primitives for auth, billing webhooks, and transactional email.",
            "Keep initial back-office tooling clean—automate high-frequency workflows first.",
            "Design normalized PostgreSQL schemas up front so Phase 2 modules attach cleanly without rewrites.",
          ],
        },
        {
          heading: "Validate with live usage in weeks, not quarters",
          paragraphs: [
            "Ten real customers using a fast v1 generate higher-signal insight in seven days than months of private speculation. Once production telemetry highlights actual bottlenecks, every follow-on sprint compounds directly.",
          ],
        },
      ],
      takeaway:
        "A disciplined MVP executes one critical workflow reliably, loads in under a second, and leaves a clean architectural runway for rapid iteration.",
    },
    {
      id: "clean-ui-over-features",
      title: "Why Clean UI Matters More Than Extra Features",
      category: "Design",
      readTime: "4 min read",
      excerpt:
        "Adding another control rarely solves confusion. Crisp hierarchy, restrained density, and responsive states make complex apps feel effortless.",
      tldr: [
        "Users judge software dependability in seconds based on spacing, typographic hierarchy, and predictability.",
        "Every additional toolbar control introduces cognitive overhead—use progressive disclosure instead.",
        "Interaction speed and smooth state feedback are inseparable from visual craft.",
      ],
      image: "/images/note-ui.jpg",
      imageAlt: "Minimalist concrete gallery stairs and slender steel rail illustrating visual clarity",
      intro:
        "Users seldom churn because an application lacks an obscure configuration switch hidden inside a dropdown. They leave when the primary workspace feels noisy, slow to scan, or ambiguous about what happens after a click.",
      sections: [
        {
          heading: "Visual restraint builds immediate credibility",
          paragraphs: [
            "When an operator or customer opens a SaaS dashboard for the first time, geometric typographic hierarchy, consistent spacing tokens, and clear primary actions signal engineering rigor long before they inspect your feature matrix.",
            "High-craft interfaces eliminate micro-hesitations: plain technical verbs over vague labels, smart defaults, and immediate optimistic feedback when data saves.",
          ],
        },
        {
          heading: "Respect the cognitive budget of every viewport",
          paragraphs: [
            "Every extra badge, banner, or inline filter competes for visual attention—especially on mobile screens where horizontal space is unforgiving.",
          ],
          bullets: [
            "Keep one primary action unmistakable per view so users never hunt for the next step.",
            "Apply progressive disclosure: reveal advanced filters and secondary actions on demand.",
            "Craft empty states, skeleton loaders, and inline validation with the exact same care as populated dashboards.",
          ],
        },
        {
          heading: "Latency is a design flaw",
          paragraphs: [
            "Even immaculate layouts feel fragile if routes stall or jump during hydration. Combining clean component design with GPU-accelerated micro-interactions and server-rendered speed turns daily tools into software people trust.",
          ],
        },
      ],
      takeaway:
        "When an application feels calm, fast, and unmistakable on day one, users stay engaged long enough to adopt everything you build next.",
    },
    {
      id: "fast-reliable-web-stack",
      title: "Choosing a Fast, Reliable Stack for Modern Web Apps",
      category: "Engineering",
      readTime: "3 min read",
      excerpt:
        "Maintainable production software prioritizes strict type safety, predictable data modeling, and low operational complexity over hype.",
      tldr: [
        "End-to-end TypeScript with Next.js App Router prevents whole classes of runtime regressions.",
        "A well-indexed PostgreSQL database and clean REST/RPC handlers cover 95% of real business workloads.",
        "Automated preview deployments and structured observability make long-term ownership calm and predictable.",
      ],
      image: "/images/note-stack.jpg",
      imageAlt: "Precision brushed steel and glass beams representing dependable cloud architecture",
      intro:
        "Selecting a technology stack should never be an unproven experiment paid for by a client's launch window. At Libream, we optimize for three durable outcomes: sub-second user speed, low maintenance friction, and immediate readability for any future engineer.",
      sections: [
        {
          heading: "End-to-end TypeScript with Next.js App Router",
          paragraphs: [
            "Strict TypeScript catches payload mismatches, null-safety bugs, and broken refactors in the editor—well before code reaches production.",
            "Paired with Next.js App Router and Tailwind CSS, public routes render cleanly at the edge while authenticated dashboards deliver fluid client interactivity from one unified codebase.",
          ],
        },
        {
          heading: "Keep backend topology simple and observable",
          paragraphs: [
            "Very few early or growth-stage products benefit from sprawling microservice meshes. A cleanly normalized PostgreSQL database, typed API routes, managed auth, and queued background workers stay remarkably fast and easy to reason about.",
          ],
          bullets: [
            "Schema-validated API contracts protect database integrity as product requirements shift.",
            "Automated preview deployments on every pull request make weekly stakeholder QA effortless.",
            "Structured error alerts and query latency metrics surface issues before users ever notice.",
          ],
        },
        {
          heading: "Engineer for year two, not just demo day",
          paragraphs: [
            "Modular data files, lean dependencies, and clean separation of UI and domain logic ensure that whether Libream continues iterating via a monthly squad or hands off to an internal team, engineering stays fast.",
          ],
        },
      ],
      takeaway:
        "The strongest production stack is fast for end users, calm to operate in production, and straightforward to evolve as your roadmap grows.",
    },
  ] as BuildNote[],
};

export const BUILD_WITH_US_CONTENT = {
  eyebrow: "Engineering & Design Careers",
  heading: "Build Production Systems With a High-Craft Team",
  subheading:
    "Libream is a small, senior-minded product studio shipping client platforms and our own cloud tools. Match your technical stack below to see open tracks and submit a concise engineering intro.",
  photos: [
    {
      id: "bwu-squad",
      src: "/images/team-collab.jpg",
      alt: "Libream engineers pairing closely on architecture and application code",
      caption: "Weekly technical syncs—zero bloated management layers.",
    },
    {
      id: "bwu-collab",
      src: "/images/studio-ai-pipeline.jpg",
      alt: "Focused engineering workstation in sunlit loft studio",
      caption: "Direct code reviews and shared ownership from schema to UI.",
    },
    {
      id: "bwu-launch",
      src: "/images/team-mobile.jpg",
      alt: "Product designer and engineer testing live mobile builds together",
      caption: "Shipping software we are proud to put our names on.",
    },
  ] as StudioPhoto[],
  culturePoints: [
    {
      title: "Production Craft Over Agency Churn",
      detail:
        "Every build uses clean TypeScript, thoughtful design systems, and automated deployments—never fragile templates.",
    },
    {
      title: "Dual-Track Exposure",
      detail:
        "Ship diverse client platforms while contributing directly to Libream's own upcoming cloud tools in the lab.",
    },
    {
      title: "Async-First Autonomy",
      detail:
        "High-trust remote collaboration with clear written specs, focused deep-work blocks, and transparent timelines.",
    },
  ],
  stackSkills: [
    {
      id: "nextjs",
      label: "Next.js",
      category: "Web Framework",
      matchesRoleIds: ["frontend-nextjs", "full-stack"],
    },
    {
      id: "typescript",
      label: "TypeScript",
      category: "Language",
      matchesRoleIds: ["frontend-nextjs", "full-stack", "mobile-apps"],
    },
    {
      id: "react-native",
      label: "React Native",
      category: "Mobile",
      matchesRoleIds: ["mobile-apps"],
    },
    {
      id: "node-python",
      label: "Node / Python",
      category: "Backend & AI",
      matchesRoleIds: ["full-stack"],
    },
    {
      id: "figma",
      label: "Figma",
      category: "Design",
      matchesRoleIds: ["ui-ux-design", "frontend-nextjs"],
    },
  ] as StackSkill[],
  roles: [
    {
      id: "frontend-nextjs",
      title: "Frontend / Next.js",
      department: "Product Engineering",
      engagement: "Full-Time / Contract",
      location: "Remote (India / Global)",
      summary:
        "Architect fast, accessible Next.js App Router applications, tokenized design systems, and 60fps Framer Motion experiences.",
      coreStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      ownership: [
        "Build modular React Server & Client components with strict typing",
        "Maintain Core Web Vitals performance and WCAG accessibility",
        "Partner directly with product designers on interaction polish",
      ],
    },
    {
      id: "full-stack",
      title: "Full-Stack",
      department: "Core Systems",
      engagement: "Full-Time / Contract",
      location: "Remote (India / Global)",
      summary:
        "Own vertical product slices end to end—from PostgreSQL schemas, auth, and AI/API workers to crisp TypeScript frontends.",
      coreStack: ["Next.js", "TypeScript", "Node / Python", "PostgreSQL"],
      ownership: [
        "Design normalized database schemas, RBAC auth, and billing webhooks",
        "Build idempotent background jobs and third-party API pipelines",
        "Manage CI/CD preview environments and production telemetry",
      ],
    },
    {
      id: "mobile-apps",
      title: "Mobile Apps",
      department: "Mobile Engineering",
      engagement: "Full-Time / Contract",
      location: "Remote (India / Global)",
      summary:
        "Engineer smooth cross-platform iOS and Android apps synced cleanly with cloud backends and offline-friendly local state.",
      coreStack: ["React Native", "TypeScript", "Expo", "REST / WebSockets"],
      ownership: [
        "Craft native-feel navigation, animations, and responsive mobile UI",
        "Implement push notifications, biometric auth, and offline sync",
        "Own App Store Connect and Google Play release pipelines",
      ],
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      department: "Product Design",
      engagement: "Full-Time / Contract",
      location: "Remote (India / Global)",
      summary:
        "Design clear, minimalist web platforms, SaaS dashboards, and mobile experiences rooted in information hierarchy and usability.",
      coreStack: ["Figma", "Design Systems", "Prototyping", "UX Flows"],
      ownership: [
        "Translate technical requirements into clean, clickable Figma prototypes",
        "Author scalable component tokens covering all interactive states",
        "Review live staging builds alongside engineers before launch",
      ],
    },
  ] as TeamRole[],
  experienceLevels: ["1–2 Years", "3–5 Years", "5+ Years"] as const,
  availabilityOptions: [
    "Immediate",
    "Within 2–4 Weeks",
    "Part-Time / Project Basis",
  ] as const,
};

export const CONTACT_CONTENT = {
  eyebrow: "Project Discovery & Scoping",
  heading: "Scope Your Next Production Build",
  subheading:
    "Configure your service track, target timeline, and budget range below. Our live scoping panel previews your engagement model—and our engineering team responds with a written technical plan within 24 hours.",
  timelines: ["2–4 Weeks", "1–2 Months", "Ongoing"] as const,
  budgets: [
    "Under $3,000",
    "$3,000 – $8,000",
    "$8,000 – $20,000",
    "$20,000+",
    "Not sure yet",
  ] as const,
  studioImage: "/images/connect-studio.jpg",
  studioImageAlt: "Calm sunlit minimalist Libream studio space ready for project kickoff",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/libream", icon: "github" as const },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/libream",
    icon: "linkedin" as const,
  },
  { label: "X", href: "https://x.com/libream", icon: "x" as const },
];
