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
  href?: string;
  label: string;
  tagline: string;
  badge: string;
  platform: string;
  focusArea: string;
  summary: string;
  plannedAreas: string[];
  milestones: LabMilestone[];
  coverImage: string;
  coverImageAlt: string;
  iconImage?: string;
  iconImageAlt?: string;
  iconBgClass?: string;
  waitlistPlaceholder: string;
  waitlistButtonLabel: string;
  waitlistConsent: string;
  ctaLabel?: string;
}

export interface ConverterPlannedArea {
  number: string;
  title: string;
  description: string;
}

export interface ConverterTrustPoint {
  title: string;
  description: string;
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
  { label: "Our Services", href: "/our-services" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Build Notes", href: "/build-notes" },
  { label: "Build With Us", href: "/build-with-us" },
];

export const HOME_CONTENT = {
  hero: {
    line1: "Liberty to Dream.",
    line2: "Software That Ships.",
    subtitle:
      "We design and build custom web apps, mobile products, AI workflows, and growth campaigns that turn ideas into measurable revenue.",
    primaryCta: { label: "Plan Your Project", href: "/contact" },
    secondaryCta: { label: "Our Services", href: "/our-services" },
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
      href: "/our-services",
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
      href: "/our-services?group=growth",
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
      href: "/our-services?selected=landing-page-optimization",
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
      href: "/our-services?selected=analytics-lead-tracking",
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
      image: "/images/dev-coding.jpg",
      imageAlt: "Software developer coding a custom application",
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
      image: "/images/web-design-studio.jpg",
      imageAlt: "Designer crafting clean website and mobile interfaces on laptop and tablet",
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
      image: "/images/campaign-analytics.jpg",
      imageAlt: "Strategist reviewing live campaign performance and ROI analytics dashboard",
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
      image: "/images/dev-coding.jpg",
      imageAlt: "Developer coding a custom web application and startup MVP",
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
      image: "/images/team-presentation.jpg",
      imageAlt: "Team reviewing a custom business operations dashboard on screen",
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
      image: "/images/ai-edge-workspace.jpg",
      imageAlt: "AI workflow and intelligent automation workstation",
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
      image: "/images/web-design-studio.jpg",
      imageAlt: "Designer and developer upgrading website speed and visual quality",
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
      image: "/images/marketing-strategy-team.jpg",
      imageAlt: "Dedicated product and growth team planning monthly sprints",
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
      image: "/images/business-analytics-team.jpg",
      imageAlt: "Marketing strategists analyzing paid ad campaign data and growth metrics",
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
      image: "/images/uiux-designer.jpg",
      imageAlt: "UI/UX designer sketching wireframes and high-converting landing pages",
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
      image: "/images/campaign-analytics.jpg",
      imageAlt: "Campaign performance dashboard and lead attribution analytics",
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
      image: "/images/marketing-strategy-team.jpg",
      imageAlt: "Strategy team planning local search and paid lead campaigns",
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
      image: "/images/ai-automation-engine.jpg",
      imageAlt: "AI-assisted product architecture and analytics dashboards",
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
      image: "/images/team-presentation.jpg",
      imageAlt: "Business team reviewing live lead and operations dashboards",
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
      src: "/images/client-consultation.jpg",
      alt: "Libream sunlit studio consultation around a wooden table",
    },
    {
      id: "why-studio-2",
      src: "/images/ai-automation-engine.jpg",
      alt: "Intelligent software engineering and real-time analytics workflows",
    },
  ] as StudioPhoto[],
};

export const LAB_CONTENT = {
  eyebrow: "Our Lab",
  heading: "Products Crafted In-House",
  subheading:
    "Alongside client software and freelance work, we build our own focused desktop and cloud tools.",
  tools: [
    {
      id: "libream-converter",
      href: "/our-lab/libream-converter",
      label: "Libream Converter",
      tagline: "Simple, fast file conversion.",
      badge: "Coming Soon",
      platform: "Windows First",
      focusArea: "File Conversion Toolkit",
      summary:
        "A file conversion toolkit we are building for Windows. Convert images, work with PDFs, format data and more, in one simple app.",
      plannedAreas: ["Images", "PDF", "Data & Text", "QR Codes", "Archives"],
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Windows Build", state: "next" },
        { label: "Early Access", state: "next" },
      ],
      coverImage: "/images/converter/banner-1600x520.png",
      coverImageAlt:
        "Libream Converter banner — Simple, fast file conversion. Coming soon.",
      iconImage: "/images/converter/app-icon.png",
      iconImageAlt: "Libream Converter app icon",
      waitlistPlaceholder: "you@company.com",
      waitlistButtonLabel: "Join Waitlist",
      waitlistConsent:
        "We will only email you when Libream Converter launches.",
      ctaLabel: "Open Product Page",
    },
    {
      id: "libream-spot",
      href: "/our-lab/libream-spot",
      label: "Libream Spot",
      tagline: "Application debugging & reliability intelligence.",
      badge: "Coming Soon",
      platform: "Cloud SaaS",
      focusArea: "Engineering Intelligence",
      summary:
        "A cloud SaaS platform that investigates web apps automatically, correlates related browser and API failures into root-cause chains, evaluates user impact, and recommends actionable fixes.",
      plannedAreas: [
        "Auto Diagnostics",
        "Failure Correlation",
        "Root Cause Analysis",
        "Impact Analysis",
        "Health Scoring",
      ],
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Core Build", state: "next" },
        { label: "Early Access", state: "next" },
      ],
      coverImage: "/images/spot/banner.jpg",
      coverImageAlt: "Libream Spot banner — Application debugging and reliability intelligence",
      iconImage: "/images/spot/app-icon.png",
      iconImageAlt: "Libream Spot app icon",
      iconBgClass: "bg-white",
      waitlistPlaceholder: "you@company.com",
      waitlistButtonLabel: "Join Waitlist",
      waitlistConsent:
        "We will only email you when Libream Spot early access opens.",
      ctaLabel: "Open Product Page",
    },
  ] as LabTool[],
};

export const LIBREAM_CONVERTER_CONTENT = {
  slug: "libream-converter",
  name: "Libream Converter",
  oneLiner: "Simple, fast file conversion.",
  status: "Coming Soon",
  platform: "Windows First",
  coverImage: "/images/converter/banner-1600x520.png",
  coverImageAlt:
    "Libream Converter banner — Simple, fast file conversion. Coming soon.",
  iconImage: "/images/converter/app-icon.png",
  iconImageAlt: "Libream Converter app icon",
  description:
    "Libream Converter is a file conversion toolkit we are building for Windows. Convert images, work with PDFs, format data and more, in one simple app. We are building it carefully and will share details soon. Join the waiting list to hear when it launches.",
  waitlist: {
    placeholder: "Enter your email address",
    buttonLabel: "Join Waiting List",
    consentLine:
      "By joining, you agree to receive launch updates for Libream Converter. We will not share your email.",
  },
  plannedTools: [
    {
      number: "01",
      title: "Images",
      description:
        "Convert and prepare everyday image files quickly without juggling multiple web tabs.",
    },
    {
      number: "02",
      title: "PDF",
      description:
        "Combine, split, and tidy up PDF documents with clean, straightforward controls.",
    },
    {
      number: "03",
      title: "Data & Text",
      description:
        "Format structured data and handle everyday text utilities in a single workspace.",
    },
    {
      number: "04",
      title: "QR Codes",
      description:
        "Create crisp QR codes for links, contact details, and everyday business sharing.",
    },
    {
      number: "05",
      title: "Archives",
      description:
        "Pack and extract common archive folders cleanly without cluttered menus.",
    },
  ] as ConverterPlannedArea[],
  whyLibream: [
    {
      title: "Windows Comes First",
      description:
        "Designed from the ground up as a focused Windows desktop utility for everyday file workflows.",
    },
    {
      title: "Built Carefully, Shared Honestly",
      description:
        "We will publish the exact list of supported formats, system requirements, and release notes only once built and tested.",
    },
    {
      title: "Direct Feedback Loop",
      description:
        "Have a file task you deal with every week? Share feedback directly with our team as we build.",
    },
  ] as ConverterTrustPoint[],
  about: {
    eyebrow: "About Libream",
    heading: "Practical Products & Custom Client Software",
    body: "Libream builds SaaS products and takes on freelance and custom software work for businesses. Libream Converter is our next in-house product, currently in early development.",
    feedbackCta: "Send Feedback",
    servicesCta: "Explore Client Services",
  },
};

export const LIBREAM_SPOT_CONTENT = {
  slug: "libream-spot",
  name: "Libream Spot",
  oneLiner:
    "Application Debugging, Reliability & Engineering Intelligence Platform.",
  status: "Coming Soon",
  platform: "Cloud SaaS",
  coverImage: "/images/spot/banner.jpg",
  coverImageAlt: "Libream Spot banner",
  iconImage: "/images/spot/app-icon.png",
  iconImageAlt: "Libream Spot app icon",
  description:
    "Libream Spot is a SaaS platform designed for web application diagnostics, automated debugging, failure correlation, reliability intelligence, and predictive engineering. Rather than displaying disconnected browser errors, Libream Spot investigates a target URL automatically, correlates related failures into root-cause chains, evaluates user-facing impact, and recommends actionable fixes.",
  waitlist: {
    placeholder: "Enter your work email",
    buttonLabel: "Join Waiting List",
    consentLine:
      "By joining, you agree to receive early access and release updates for Libream Spot. We will not share your email.",
  },
  capabilities: [
    {
      number: "01",
      title: "Automated Diagnostics",
      description:
        "Automatically inspect target web applications in isolated browser sessions and capture structured runtime, API, network, and performance telemetry.",
    },
    {
      number: "02",
      title: "Failure Correlation",
      description:
        "Group related runtime errors, HTTP failures, and broken resources into causal failure chains instead of noisy, disconnected alerts.",
    },
    {
      number: "03",
      title: "Root Cause Analysis",
      description:
        "Analyze collected telemetry with structured diagnostic reasoning to explain probable root causes with clear confidence levels and context.",
    },
    {
      number: "04",
      title: "User Impact Analysis",
      description:
        "Identify affected pages, routes, dependent API calls, and user-facing flows connected to each correlated incident.",
    },
    {
      number: "05",
      title: "Actionable Recommendations",
      description:
        "Receive prioritized investigation steps, probable fixes, and validation checks tied directly to observed scan findings.",
    },
    {
      number: "06",
      title: "Dynamic Health Scoring",
      description:
        "Track application stability dynamically using evidence-based scores across runtime reliability, API health, resources, and performance.",
    },
  ] as ConverterPlannedArea[],
  principles: [
    {
      title: "First-Party Diagnostic Engine",
      description:
        "Core value is powered by proprietary diagnostic logic, isolated browser automation, and deterministic correlation—external integrations enhance rather than replace it.",
    },
    {
      title: "Security & Isolation From Day One",
      description:
        "Hostname validation, sandboxed browser execution per scan, and strict telemetry sanitization are built into the foundation from day one.",
    },
    {
      title: "Evidence Over Guesswork",
      description:
        "Findings are deduplicated via error fingerprinting and every root cause, health score, and recommendation stays grounded in real captured scan evidence.",
    },
  ] as ConverterTrustPoint[],
  about: {
    eyebrow: "About Libream",
    heading: "Built In-House by Libream",
    body: "Libream builds its own SaaS products alongside custom software and growth systems for client teams. Libream Spot is currently in active development and coming soon.",
    feedbackCta: "Share Feedback",
    servicesCta: "Explore Client Services",
  },
};

export const BUILD_WITH_US_CONTENT = {
  eyebrow: "Careers",
  heading: "Build Meaningful Work With Us",
  subheading:
    "We are a small, focused team building client software, growth systems, and our own cloud apps.",
  photos: [
    { id: "bwu-1", src: "/images/marketing-strategy-team.jpg", alt: "Libream product and growth strategy session" },
    { id: "bwu-2", src: "/images/client-consultation.jpg", alt: "Libream sunlit studio workspace meeting" },
    { id: "bwu-3", src: "/images/uiux-designer.jpg", alt: "UI/UX designer sketching clean product interfaces" },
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
  studioImage: "/images/client-consultation.jpg",
  studioImageAlt: "Libream team meeting in a warm sunlit studio",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/libream", icon: "github" as const },
  { label: "LinkedIn", href: "https://linkedin.com/company/libream", icon: "linkedin" as const },
  { label: "X", href: "https://x.com/libream", icon: "x" as const },
];
