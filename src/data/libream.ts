export interface NavLink {
  label: string;
  href: string;
}

export interface StudioPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface ServiceDetailLayer {
  layer: string;
  tools: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  group: "Software & Apps" | "Growth & Marketing";
  title: string;
  summary: string;
  deliverables: string[];
  howWeDoIt: ServiceDetailLayer[];
  typicalTimeline: string;
  image: string;
  imageAlt: string;
}

export interface ScopeModule {
  id: string;
  group: "Software" | "Growth";
  label: string;
  weeksMin: number;
  weeksMax: number;
  sprints: number;
}

export interface SolutionPlaybook {
  id: string;
  tag: string;
  title: string;
  whatWeBuild: string[];
  howWeGrowIt: string[];
  recommendedService: string;
  image: string;
  imageAlt: string;
}

export interface WhyUsStage {
  number: string;
  title: string;
  summary: string;
}

export interface WhyUsPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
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
  milestones: LabMilestone[];
  image: string;
  imageAlt: string;
}

export interface OpenArea {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
}

export const SITE_META = {
  name: "Libream",
  title: "Libream — Custom Software, Growth Marketing & Cloud Tools",
  description:
    "Libream builds custom websites, web apps, and mobile apps paired with paid ads, local SEO, and clear lead tracking.",
  tagline: "Custom software, growth campaigns, and cloud tools crafted in one studio.",
  copyright: "© 2026 Libream. All rights reserved.",
  logoSrc: "/images/newlogo.png",
  iconSrc: "/images/favicon-terracotta.png?v=2",
  primaryCtaLabel: "Let's Talk",
  email: "support@libream.com",
  phones: [
    { display: "+918778581190", href: "+918778581190" },
    { display: "+919585484909", href: "+919585484909" },
  ],
  location: "India • Serving Clients Worldwide",
  responseTime: "Within 24 hours",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Lab", href: "/our-lab" },
  { label: "Our Services", href: "/services" },
  { label: "Use Cases", href: "/solutions" },
  { label: "Build Notes", href: "/blog" },
  { label: "Build With Us", href: "/build-with-us" },
];

export const HOME_CONTENT = {
  hero: {
    line1: "Liberty to Dream.",
    line2: "Software That Ships.",
    subtitle:
      "We design and build custom web apps, mobile products, AI workflows, and growth campaigns that turn ideas into measurable revenue.",
    primaryCta: { label: "Plan Your Project", href: "/contact" },
    secondaryCta: { label: "Our Services", href: "/services" },
    videoSrc: "/media/libream-hero.mp4",
  },
  growthLoop: [
    {
      step: "01",
      title: "Build",
      short: "Websites & apps",
      summary: "Fast, mobile-ready websites, portals, and apps built cleanly.",
      bullets: [
        "Responsive web & mobile screens",
        "Secure logins & online payments",
        "Easy updates as you grow",
      ],
      href: "/services",
      cta: "Software Services",
    },
    {
      step: "02",
      title: "Attract",
      short: "Ads & Local SEO",
      summary: "Reach nearby and ready-to-buy customers across Google and Meta.",
      bullets: [
        "Meta, Google & LinkedIn campaigns",
        "Google Business & Maps ranking",
        "Targeted local search visibility",
      ],
      href: "/services?group=growth",
      cta: "Growth Services",
    },
    {
      step: "03",
      title: "Convert",
      short: "Landing pages",
      summary: "Focused campaign pages that turn clicks into real calls and leads.",
      bullets: [
        "Clear, fast mobile landing pages",
        "Friction-free forms & call buttons",
        "Ongoing conversion improvements",
      ],
      href: "/services?selected=landing-page-optimization",
      cta: "Landing Pages",
    },
    {
      step: "04",
      title: "Measure",
      short: "Clear ROI tracking",
      summary: "Simple tracking showing exactly which channels bring real revenue.",
      bullets: [
        "Meta Pixel & Google Analytics setup",
        "Accurate lead & call attribution",
        "Simple 1-page monthly ROI reports",
      ],
      href: "/services?selected=analytics-lead-tracking",
      cta: "Analytics & Tracking",
    },
  ],
  studioDeck: [
    {
      id: "deck-build",
      tab: "Software",
      title: "Built Cleanly From Day One",
      description:
        "Direct collaboration with the builders creating your site or app—with working weekly previews.",
      points: [
        "Clear scope before starting",
        "Weekly live preview links",
        "Hosting, domain & security handled",
      ],
      image: "/images/team-collab.jpg",
      imageAlt: "Libream engineers collaborating at a studio desk",
    },
    {
      id: "deck-mobile",
      tab: "Design & Mobile",
      title: "Designed for Real Phones",
      description:
        "Every screen, form, and button is tested on real mobile devices before launch.",
      points: [
        "Clean, uncluttered layouts",
        "Smooth iOS & Android apps",
        "High-converting ad landing pages",
      ],
      image: "/images/team-mobile.jpg",
      imageAlt: "Designer and developer testing mobile screens together",
    },
    {
      id: "deck-growth",
      tab: "Growth & ROI",
      title: "Honest Numbers Every Month",
      description:
        "Paid ads, local SEO, and clear analytics connected so you see real returns.",
      points: [
        "Google Search & Maps ranking",
        "Meta, Google & LinkedIn leads",
        "Simple monthly ROI reports",
      ],
      image: "/images/team-dashboard.jpg",
      imageAlt: "Strategist reviewing live analytics and campaign performance",
    },
  ],
};

export const SERVICES_CONTENT = {
  eyebrow: "Our Services",
  heading: "Software & Growth Under One Roof",
  subheading: "Ten focused services to build your product and bring real customers.",
  items: [
    {
      id: "saas-products-mvps",
      number: "01",
      group: "Software & Apps",
      title: "Web Apps & Startup MVPs",
      summary:
        "Complete custom web applications with user accounts, dashboards, and online payments.",
      deliverables: [
        "User logins & team permissions",
        "Customer & admin dashboards",
        "Stripe or Razorpay payments",
        "Cloud launch & daily backups",
      ],
      howWeDoIt: [
        { layer: "Frontend", tools: "Next.js • React • Tailwind CSS" },
        { layer: "Backend & Data", tools: "PostgreSQL • Secure Auth" },
        { layer: "Payments & Cloud", tools: "Stripe / Razorpay • Auto Backups" },
      ],
      typicalTimeline: "4 – 8 weeks",
      image: "/images/team-dashboard.jpg",
      imageAlt: "Developer building a custom web application dashboard",
    },
    {
      id: "internal-ops-portals",
      number: "02",
      group: "Software & Apps",
      title: "Business Portals & Internal Tools",
      summary:
        "Replace messy spreadsheets with a clean, custom portal for your staff or clients.",
      deliverables: [
        "Fast searchable order & task lists",
        "Branded client status portals",
        "Staff roles & PDF/Excel exports",
        "Mobile-ready manager views",
      ],
      howWeDoIt: [
        { layer: "Workspace UI", tools: "Fast Tables • Instant Filters" },
        { layer: "Access Control", tools: "Staff & Client Permissions" },
        { layer: "Storage", tools: "Cloud Database • File Uploads" },
      ],
      typicalTimeline: "3 – 6 weeks",
      image: "/images/team-collab.jpg",
      imageAlt: "Two developers reviewing an internal business portal",
    },
    {
      id: "ai-workflows-automation",
      number: "03",
      group: "Software & Apps",
      title: "AI Helpers & Tool Integrations",
      summary:
        "Connect your CRM, payments, WhatsApp, or AI tools so daily work runs automatically.",
      deliverables: [
        "Website-to-CRM & billing syncs",
        "Smart AI document & lead sorting",
        "Automatic alerts & retries",
        "Secure key & data handling",
      ],
      howWeDoIt: [
        { layer: "Integrations", tools: "REST APIs • Webhooks" },
        { layer: "AI Workflows", tools: "Document Parsing • Smart Routing" },
        { layer: "Reliability", tools: "Background Queues • Alerts" },
      ],
      typicalTimeline: "2 – 4 weeks",
      image: "/images/studio-ai-pipeline.jpg",
      imageAlt: "Studio workstation for automated software workflows",
    },
    {
      id: "cross-platform-mobile",
      number: "04",
      group: "Software & Apps",
      title: "Mobile Apps (iOS & Android)",
      summary:
        "Smooth apps for iPhones and Android phones synced live with your cloud backend.",
      deliverables: [
        "Unified iOS & Android codebase",
        "Live sync & push notifications",
        "Tested on physical phones",
        "App Store & Play Store launch",
      ],
      howWeDoIt: [
        { layer: "Mobile App", tools: "React Native • Smooth Gestures" },
        { layer: "Cloud Sync", tools: "Real-Time APIs • Push Alerts" },
        { layer: "Release", tools: "App Store & Google Play Prep" },
      ],
      typicalTimeline: "6 – 10 weeks",
      image: "/images/services-studio.jpg",
      imageAlt: "Smartphone and laptop setup for mobile app development",
    },
    {
      id: "app-rescue-speed",
      number: "05",
      group: "Software & Apps",
      title: "Website & App Speed Upgrades",
      summary:
        "Fix slow, buggy, or outdated websites and apps without taking your business offline.",
      deliverables: [
        "Speed, bug & mobile audit",
        "Safe step-by-step code cleanup",
        "Security & plugin updates",
        "Faster page & database loads",
      ],
      howWeDoIt: [
        { layer: "Performance", tools: "Asset & Code Optimization" },
        { layer: "Stability", tools: "Bug Fixes • Security Patches" },
        { layer: "Rollout", tools: "Zero-Downtime Staged Releases" },
      ],
      typicalTimeline: "2 – 5 weeks",
      image: "/images/why-us.jpg",
      imageAlt: "Minimalist studio desk focused on performance auditing",
    },
    {
      id: "dedicated-product-squad",
      number: "06",
      group: "Software & Apps",
      title: "Monthly Tech & Design Partner",
      summary:
        "Ongoing monthly help for new features, design updates, bug fixes, and smooth upkeep.",
      deliverables: [
        "Regular weekly updates & releases",
        "Priority bug fixes & monitoring",
        "New landing pages on demand",
        "Direct access to our builders",
      ],
      howWeDoIt: [
        { layer: "Design & Dev", tools: "Unified Monthly Cadence" },
        { layer: "Maintenance", tools: "Updates • Backups • Uptime" },
        { layer: "Communication", tools: "Weekly Summaries • Direct Chat" },
      ],
      typicalTimeline: "Monthly retainer",
      image: "/images/team-mobile.jpg",
      imageAlt: "Designer and developer working on monthly product releases",
    },
    {
      id: "performance-marketing-paid-ads",
      number: "07",
      group: "Growth & Marketing",
      title: "Performance Marketing (Paid Ads)",
      summary:
        "Lead-generation and sales campaigns on Meta (Instagram/Facebook), Google, and LinkedIn.",
      deliverables: [
        "Meta, Google & LinkedIn setup",
        "Audience targeting & ad copy",
        "Weekly budget & bid tuning",
        "Direct lead & call tracking",
      ],
      howWeDoIt: [
        { layer: "Platforms", tools: "Meta Ads • Google Ads • LinkedIn" },
        { layer: "Optimization", tools: "Weekly Testing • Cost Control" },
        { layer: "Attribution", tools: "Conversion Tracking • CRM Sync" },
      ],
      typicalTimeline: "1 week setup • Monthly",
      image: "/images/topic-digital-marketing.jpg",
      imageAlt: "Digital marketing team planning paid social and search campaigns",
    },
    {
      id: "seo-local-search",
      number: "08",
      group: "Growth & Marketing",
      title: "SEO & Local Search (Google Business)",
      summary:
        "Rank higher on Google Search and Google Maps so local customers find you first.",
      deliverables: [
        "Google Business Profile setup",
        "Local Maps & service keywords",
        "Fast, clean on-page SEO",
        "Monthly call & rank progress",
      ],
      howWeDoIt: [
        { layer: "Local Maps", tools: "Google Business Optimization" },
        { layer: "On-Page SEO", tools: "Clean Structure • Fast Mobile" },
        { layer: "Tracking", tools: "Search Console • Maps Calls" },
      ],
      typicalTimeline: "2 weeks setup • Monthly",
      image: "/images/topic-seo-maps.jpg",
      imageAlt: "Specialist analyzing Google Maps pins and search growth",
    },
    {
      id: "landing-page-optimization",
      number: "09",
      group: "Growth & Marketing",
      title: "Landing Page & Conversion Optimization",
      summary:
        "Focused campaign pages that turn ad clicks into actual calls, form fills, or sales.",
      deliverables: [
        "Mobile-first campaign page",
        "Clear offer & trust layout",
        "Short forms, call & WhatsApp CTAs",
        "Speed & click tracking built in",
      ],
      howWeDoIt: [
        { layer: "Structure", tools: "Message-Matched Headlines" },
        { layer: "Mobile UX", tools: "Fast Load • Simple Forms" },
        { layer: "Lift", tools: "Conversion Rate Testing" },
      ],
      typicalTimeline: "1 – 2 weeks",
      image: "/images/topic-landing-design.jpg",
      imageAlt: "Designer crafting a clean high-converting landing page",
    },
    {
      id: "analytics-lead-tracking",
      number: "10",
      group: "Growth & Marketing",
      title: "Analytics & Lead Tracking",
      summary:
        "Meta Pixel, Google Analytics, and simple monthly ROI reports showing what brings revenue.",
      deliverables: [
        "Google Analytics (GA4) setup",
        "Meta Pixel & Google conversions",
        "Lead source tracking on forms",
        "Simple 1-page monthly ROI report",
      ],
      howWeDoIt: [
        { layer: "Events", tools: "GA4 • Tag Manager • Meta Pixel" },
        { layer: "Attribution", tools: "UTM Tracking • Call & Form Logs" },
        { layer: "Reporting", tools: "Clear Monthly ROI Summary" },
      ],
      typicalTimeline: "1 week setup • Monthly",
      image: "/images/topic-analytics-roi.jpg",
      imageAlt: "Marketer and analyst reviewing conversion charts and ROI reports",
    },
  ] as ServiceItem[],
  scopeEstimator: {
    heading: "Quick Project Estimator",
    subheading: "Select what you need to see a rough timeline.",
    modules: [
      { id: "web-app", group: "Software", label: "Website or Web App", weeksMin: 2, weeksMax: 4, sprints: 2 },
      { id: "mobile-app", group: "Software", label: "Mobile App (iOS & Android)", weeksMin: 4, weeksMax: 6, sprints: 3 },
      { id: "landing-pages", group: "Growth", label: "Campaign Landing Pages", weeksMin: 1, weeksMax: 2, sprints: 1 },
      { id: "paid-ads", group: "Growth", label: "Paid Ads (Meta / Google)", weeksMin: 1, weeksMax: 1, sprints: 1 },
      { id: "local-seo", group: "Growth", label: "SEO & Google Business", weeksMin: 1, weeksMax: 2, sprints: 1 },
      { id: "analytics-tracking", group: "Growth", label: "Analytics & Lead Tracking", weeksMin: 1, weeksMax: 1, sprints: 1 },
    ] as ScopeModule[],
  },
};

export const SOLUTIONS_CONTENT = {
  eyebrow: "Use Cases",
  heading: "Built for Real Business Goals",
  subheading: "How we combine software, ads, SEO, and tracking for different teams.",
  playbooks: [
    {
      id: "local-service-growth",
      tag: "Clinics & Local Services",
      title: "Rank Locally & Turn Searches Into Calls",
      whatWeBuild: [
        "Fast mobile website & service pages",
        "One-tap call & WhatsApp enquiry forms",
      ],
      howWeGrowIt: [
        "Google Business & Maps optimization",
        "Local Meta & Google ads with call tracking",
      ],
      recommendedService: "SEO & Local Search (Google Business)",
      image: "/images/team-mobile.jpg",
      imageAlt: "Team checking mobile booking experience",
    },
    {
      id: "startup-launch-engine",
      tag: "Startups & New Products",
      title: "Launch Your App & Bring First Users",
      whatWeBuild: [
        "Focused v1 web or mobile app with payments",
        "Clean product landing page",
      ],
      howWeGrowIt: [
        "Targeted Meta, Google, or LinkedIn ads",
        "Sign-up & conversion tracking from day one",
      ],
      recommendedService: "Web Apps & Startup MVPs",
      image: "/images/team-dashboard.jpg",
      imageAlt: "Builder working on a clean web application dashboard",
    },
    {
      id: "ops-and-lead-system",
      tag: "Growing Teams & B2B",
      title: "Replace Spreadsheets & Track Every Lead",
      whatWeBuild: [
        "Custom internal lead & operations portal",
        "Automatic website-to-CRM & billing sync",
      ],
      howWeGrowIt: [
        "High-converting campaign landing pages",
        "Monthly ROI reports tied to real sales",
      ],
      recommendedService: "Business Portals & Internal Tools",
      image: "/images/team-collab.jpg",
      imageAlt: "Team mapping a custom business portal",
    },
  ] as SolutionPlaybook[],
};

export const WHY_US_CONTENT = {
  eyebrow: "Approach",
  heading: "One Team. Clear Work. Real Results.",
  subheading: "Simple communication, reliable software, and honest marketing numbers.",
  stages: [
    { number: "01", title: "Understand", summary: "Clear plan & honest timeline." },
    { number: "02", title: "Design", summary: "Clean, mobile-first screens." },
    { number: "03", title: "Build", summary: "Fast software, weekly previews." },
    { number: "04", title: "Launch", summary: "Hosting, speed & tracking set." },
    { number: "05", title: "Grow", summary: "Ads, SEO & steady support." },
  ] as WhyUsStage[],
  pillars: [
    {
      id: "one-roof",
      number: "01",
      title: "Software & Growth Together",
      summary:
        "Your website, landing pages, SEO, ads, and tracking are built by one connected team.",
    },
    {
      id: "plain-clarity",
      number: "02",
      title: "Plain English & Weekly Links",
      summary:
        "No jargon or guesswork—open working previews every week and read clear monthly reports.",
    },
    {
      id: "built-to-last",
      number: "03",
      title: "Fast & Mobile-Ready",
      summary:
        "Every build is tested on real phones, loads quickly, and stays easy to update later.",
    },
    {
      id: "long-term-care",
      number: "04",
      title: "Support After Launch",
      summary:
        "We stay available to tune campaigns, improve pages, and ship new features as you grow.",
    },
  ] as WhyUsPillar[],
  craftPhotos: [
    {
      id: "why-studio-1",
      src: "/images/why-us.jpg",
      alt: "Clean sunlit studio desk at Libream",
    },
    {
      id: "why-studio-2",
      src: "/images/connect-studio.jpg",
      alt: "Calm sunlit Libream workspace",
    },
  ] as StudioPhoto[],
};

export const LAB_CONTENT = {
  eyebrow: "Our Lab",
  heading: "Cloud Tools Crafted In-House",
  subheading:
    "Alongside client work, we are building our own simple, fast cloud tools for everyday teams.",
  tools: [
    {
      id: "lab-cloud-01",
      label: "Upcoming Libream Cloud Tool — 01",
      badge: "In Progress",
      focusArea: "Daily Workspace",
      summary:
        "A fast browser workspace keeping daily notes, handoffs, and checklists in one clean place.",
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Core Build", state: "done" },
        { label: "Early Access", state: "next" },
      ],
      image: "/images/topic-lab-workspace.jpg",
      imageAlt: "Builder working on Libream cloud workspace tool",
    },
    {
      id: "lab-cloud-02",
      label: "Upcoming Libream Cloud Tool — 02",
      badge: "In Progress",
      focusArea: "Client & Task Clarity",
      summary:
        "A simple cloud tool for tracking recurring tasks, deliverables, and quick client sign-offs.",
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Core Build", state: "done" },
        { label: "Early Access", state: "next" },
      ],
      image: "/images/topic-lab-tasks.jpg",
      imageAlt: "Two builders testing Libream cloud task tracker",
    },
  ] as LabTool[],
  waitlist: {
    title: "Join Early Access",
    subtitle: "Leave your email for a single invite when our first tools go live.",
    placeholder: "you@company.com",
    buttonLabel: "Join Waitlist",
  },
};

export const BUILD_WITH_US_CONTENT = {
  eyebrow: "Careers",
  heading: "Build Meaningful Work With Us",
  subheading:
    "We are a small, focused team building client software, growth systems, and our own cloud apps.",
  photos: [
    { id: "bwu-1", src: "/images/team-collab.jpg", alt: "Libream builders collaborating" },
    { id: "bwu-2", src: "/images/studio-ai-pipeline.jpg", alt: "Libream studio desk" },
    { id: "bwu-3", src: "/images/team-mobile.jpg", alt: "Design and mobile review" },
  ] as StudioPhoto[],
  values: [
    { title: "Pride in Craft", detail: "Clean screens, fast code, and honest marketing reports." },
    { title: "Calm Autonomy", detail: "Remote-friendly work with clear ownership and zero clutter." },
    { title: "Client + Lab Work", detail: "Ship real business tools alongside our own cloud products." },
  ],
  openAreas: [
    { id: "web-app-developers", title: "Web & App Developers", department: "Engineering", type: "Full-Time / Project", location: "Remote" },
    { id: "ui-ux-designers", title: "UI/UX & Web Designers", department: "Design", type: "Full-Time / Project", location: "Remote" },
    { id: "growth-marketing", title: "Performance Marketers & SEO", department: "Growth", type: "Full-Time / Project", location: "Remote" },
    { id: "general-application", title: "Open / General Application", department: "Studio", type: "Flexible", location: "Remote" },
  ] as OpenArea[],
};

export const CONTACT_CONTENT = {
  eyebrow: "Contact",
  heading: "Plan Your Project With Libream",
  subheading: "Pick what you need below—we reply within 24 hours with a clear plan.",
  timelines: ["As Soon As Possible", "1–2 Months", "Ongoing Monthly"] as const,
  budgets: [
    "Under $1,500",
    "$1,500 – $5,000",
    "$5,000 – $15,000",
    "$15,000+",
    "Not sure yet",
  ] as const,
  studioImage: "/images/connect-studio.jpg",
  studioImageAlt: "Bright minimalist Libream workspace",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/libream", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/company/libream", icon: "linkedin" as const },
  { label: "X", href: "https://x.com/libream", icon: "x" as const },
];
