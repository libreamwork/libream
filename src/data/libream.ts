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

export interface ServiceDetailLayer {
  layer: string;
  tools: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  group: "Software & Apps" | "Growth & Marketing";
  title: string;
  shortDescription: string;
  summary: string;
  deliverables: string[];
  howWeDoIt: ServiceDetailLayer[];
  idealFor: string;
  typicalTimeline: string;
  image: string;
  imageAlt: string;
}

export interface ScopeModule {
  id: string;
  group: "Software" | "Growth";
  label: string;
  description: string;
  weeksMin: number;
  weeksMax: number;
  sprints: number;
}

export interface SolutionPlaybook {
  id: string;
  eyebrow: string;
  title: string;
  challenge: string;
  whatWeBuild: string[];
  howWeGrowIt: string[];
  outcome: string;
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
  shortTag: string;
  summary: string;
  points: string[];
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
  behindTheScenes: string;
  milestones: LabMilestone[];
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export interface OpenArea {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
}

export const SITE_META = {
  name: "Libream",
  title: "Libream — Custom Software, Growth Marketing & In-House Cloud Tools",
  description:
    "Libream builds fast custom websites, web apps, and mobile apps—and helps businesses grow with Google SEO, paid ads, high-converting landing pages, and clear lead tracking.",
  tagline:
    "Custom websites, apps, and practical growth marketing—plus our own cloud tools built in-house.",
  copyright: "© 2026 Libream. All rights reserved.",
  logoSrc: "/images/libream-logo.png",
  iconSrc: "/images/libream-mark.png",
  primaryCtaLabel: "Let's Talk",
  email: "support@libream.com",
  phones: [
    { display: "877 858 1190", href: "+918778581190" },
    { display: "95854 84909", href: "+919585484909" },
  ],
  location: "India • Serving Clients Worldwide",
  responseTime: "Within 24 hours",
};

/** Exact requested navigation order & modern user-friendly labels */
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Lab", href: "/our-lab" },
  { label: "Our Services", href: "/services" },
  { label: "Use Cases", href: "/solutions" },
  { label: "The Libream Way", href: "/why-us" },
  { label: "Build Notes", href: "/blog" },
  { label: "Build With Us", href: "/build-with-us" },
];

export const HOME_CONTENT = {
  hero: {
    headline: "We Build Software That Works—and Bring Customers Straight to It.",
    subtitle:
      "Libream designs and builds fast websites, web apps, and mobile apps, runs focused Google & Meta campaigns to bring real leads, and creates our own practical cloud tools in our lab.",
    primaryCta: { label: "Plan Your Project", href: "/contact" },
    secondaryCta: { label: "Explore Services", href: "/services" },
    videoSrc: "/media/libream-hero.mp4",
  },
  growthLoop: [
    {
      step: "01",
      title: "Build Your Website or App",
      short: "Fast, clean & mobile-ready",
      summary:
        "We design and build a dependable website, web app, or mobile app that looks clear, opens fast on phones, and is easy for your customers and staff to use every day.",
      bullets: [
        "Clean layouts that work smoothly on phones, tablets, and desktops",
        "Customer logins, booking flows, dashboards, and online payments",
        "Built cleanly so updates and new features stay simple later",
      ],
      href: "/services",
      cta: "See Software Services",
    },
    {
      step: "02",
      title: "Bring the Right Customers",
      short: "Paid ads & Google Maps SEO",
      summary:
        "Once your site or app is ready, we help people actually find it—through targeted Instagram, Facebook, Google, and LinkedIn ads alongside local Google Search and Maps ranking.",
      bullets: [
        "Lead-generation campaigns on Meta, Google Search, and LinkedIn",
        "Google Business Profile and local SEO so nearby buyers find you first",
        "Clear ad messaging matched to what people are actively searching for",
      ],
      href: "/services?group=growth",
      cta: "See Growth Services",
    },
    {
      step: "03",
      title: "Turn Clicks Into Real Leads",
      short: "Focused landing pages",
      summary:
        "Instead of sending ad clicks to a cluttered homepage, we build dedicated campaign pages designed to turn visitors into actual phone calls, WhatsApp messages, form fills, or sales.",
      bullets: [
        "Clear headlines and simple layouts that answer buyer questions fast",
        "Short, friction-free enquiry forms built for mobile users",
        "Ongoing page improvements based on how real visitors behave",
      ],
      href: "/services?selected=landing-page-optimization",
      cta: "See Landing Pages",
    },
    {
      step: "04",
      title: "Track Every Rupee & Scale",
      short: "Simple monthly ROI reports",
      summary:
        "No more guessing which ads or pages are paying off. We connect Meta Pixel, Google Analytics, and clear lead tracking so you see exactly what brings real business every month.",
      bullets: [
        "Accurate Meta Pixel and Google Analytics conversion setup",
        "Plain-English monthly reports showing spend, leads, and real results",
        "Steady improvements each month so your marketing gets sharper over time",
      ],
      href: "/services?selected=analytics-lead-tracking",
      cta: "See Tracking & Reports",
    },
  ],
  studioDeck: [
    {
      id: "deck-build",
      tab: "Custom Software",
      title: "Built Carefully From First Sketch to Live Launch",
      description:
        "Our developers and designers sit together to plan, build, and test your website or app—sharing weekly live previews so you always know exactly where things stand.",
      points: [
        "Direct communication with the people actually doing the work",
        "Weekly working links you can open and test on your own phone",
        "Full setup of hosting, domain, security, and backups included",
      ],
      image: "/images/team-collab.jpg",
      imageAlt: "Two Libream team members working together on laptops in the studio",
    },
    {
      id: "deck-mobile",
      tab: "Design & Mobile",
      title: "Designed for Real People on Real Phones",
      description:
        "Most of your customers will meet your business on a mobile screen first. We test every screen, form, and button on real phones so nothing feels cramped or confusing.",
      points: [
        "Easy-to-read pages with clear buttons and zero clutter",
        "Smooth iOS and Android mobile apps connected to your cloud data",
        "Focused campaign landing pages built specifically for ad traffic",
      ],
      image: "/images/team-mobile.jpg",
      imageAlt: "Designer and developer testing mobile screens together at a wooden desk",
    },
    {
      id: "deck-growth",
      tab: "Ads, SEO & Reports",
      title: "Clear Numbers, Honest Reporting & Steady Growth",
      description:
        "From Google Business ranking to Meta and Google ad campaigns, we connect clean analytics so you always know which channels bring genuine calls and paying customers.",
      points: [
        "Google Search & Google Maps optimization for local discovery",
        "Targeted Meta, Google, and LinkedIn lead-generation campaigns",
        "Simple monthly ROI summaries you can read in two minutes",
      ],
      image: "/images/team-dashboard.jpg",
      imageAlt: "Team member reviewing live campaign performance and website analytics on a monitor",
    },
  ],
};

export const SERVICES_CONTENT = {
  eyebrow: "Our Services",
  heading: "Custom Software & Digital Growth Under One Roof",
  subheading:
    "Explore our six software services and four digital growth services below—then use the simple project estimator to plan your next step.",
  items: [
    {
      id: "saas-products-mvps",
      number: "01",
      group: "Software & Apps",
      title: "Web Apps & Startup MVPs",
      shortDescription:
        "Complete custom web apps and first-version products with user logins, dashboards, and online payments.",
      summary:
        "Turn your business idea into a fast, working web application ready for real customers. We handle design, customer accounts, dashboards, payment setup, and live launch from start to finish.",
      deliverables: [
        "Secure user sign-up, logins, and team permission levels",
        "Clean customer dashboards and easy-to-use admin screens",
        "Stripe or Razorpay subscriptions and one-time payments",
        "Live cloud setup with automatic daily data backups",
      ],
      howWeDoIt: [
        {
          layer: "Screens & Speed",
          tools: "Next.js • React • Tailwind CSS",
          detail: "Fast-loading pages that feel smooth on laptops and phones.",
        },
        {
          layer: "Accounts & Safety",
          tools: "Secure Logins • Protected Data",
          detail: "Safe password handling, staff permissions, and checked forms.",
        },
        {
          layer: "Data & Payments",
          tools: "PostgreSQL Database • Stripe / Razorpay",
          detail: "Organized data storage paired with reliable payment tracking.",
        },
        {
          layer: "Launch & Care",
          tools: "Cloud Hosting • Daily Backups",
          detail: "Smooth live launch with preview links for every update.",
        },
      ],
      idealFor:
        "Founders launching a first software product or businesses building a custom online platform.",
      typicalTimeline: "4 – 8 weeks",
      image: "/images/team-dashboard.jpg",
      imageAlt: "Developer building a custom web application dashboard in the studio",
    },
    {
      id: "internal-ops-portals",
      number: "02",
      group: "Software & Apps",
      title: "Business Portals & Internal Tools",
      shortDescription:
        "Replace messy spreadsheets and chat threads with a clean, custom portal for your team or clients.",
      summary:
        "When your team wastes hours updating sheets or chasing status updates over messages, a simple custom portal brings everything into one organized place.",
      deliverables: [
        "Fast searchable lists, order trackers, and approval screens",
        "Branded client portals for invoices, files, and project updates",
        "Staff permission controls and one-click PDF or Excel exports",
        "Mobile-friendly views so managers and field staff can check in anywhere",
      ],
      howWeDoIt: [
        {
          layer: "Daily Workspace",
          tools: "Clean Tables • Instant Search & Filters",
          detail: "Find any customer, order, or record in seconds.",
        },
        {
          layer: "Team Permissions",
          tools: "Staff & Client Access Controls",
          detail: "Everyone sees only the screens and records meant for them.",
        },
        {
          layer: "Organized Records",
          tools: "Cloud Database • File Storage",
          detail: "Safe storage for documents, invoices, and activity history.",
        },
        {
          layer: "Reliable Access",
          tools: "Private Hosting • Automatic Backups",
          detail: "Always available when your staff needs it during business hours.",
        },
      ],
      idealFor:
        "Growing businesses outgrowing spreadsheets, paper registers, or overly complicated software.",
      typicalTimeline: "3 – 6 weeks",
      image: "/images/team-collab.jpg",
      imageAlt: "Two developers reviewing a custom internal business portal together",
    },
    {
      id: "ai-workflows-automation",
      number: "03",
      group: "Software & Apps",
      title: "AI Helpers & Tool Integrations",
      shortDescription:
        "Connect your CRM, payments, WhatsApp, or AI tools so repetitive daily work runs automatically.",
      summary:
        "Stop copying the same customer details across three different apps by hand. We connect the tools you already use and add helpful AI automations that save your team hours every week.",
      deliverables: [
        "Automatic syncing between your website forms, CRM, billing, and email",
        "Practical AI tools for reading documents, sorting enquiries, or quick summaries",
        "Reliable background tasks with clear alerts if anything needs attention",
        "Safe handling of customer details and account keys",
      ],
      howWeDoIt: [
        {
          layer: "Easy Control Panel",
          tools: "Simple Activity View & Approvals",
          detail: "See what ran automatically and review important items easily.",
        },
        {
          layer: "Safe Connections",
          tools: "Verified Keys & Protected Webhooks",
          detail: "Keeps your customer data safe between connected services.",
        },
        {
          layer: "Smart Automation",
          tools: "API Bridges • AI Workflows",
          detail: "Connects payment gateways, CRMs, spreadsheets, and AI models.",
        },
        {
          layer: "Peace of Mind",
          tools: "Automatic Retries & Alerts",
          detail: "If a third-party app blinks, your workflow retries cleanly.",
        },
      ],
      idealFor:
        "Teams losing hours every week to manual data entry, sorting leads, or disconnected apps.",
      typicalTimeline: "2 – 4 weeks",
      image: "/images/studio-ai-pipeline.jpg",
      imageAlt: "Quiet studio workspace for building automated software connections",
    },
    {
      id: "cross-platform-mobile",
      number: "04",
      group: "Software & Apps",
      title: "Mobile Apps (iOS & Android)",
      shortDescription:
        "Smooth apps for iPhones and Android phones connected directly to your cloud backend.",
      summary:
        "Reach your customers right on their phones with one clean app built for both iOS and Android—complete with instant notifications, smooth screens, and full App Store and Play Store launch help.",
      deliverables: [
        "One smooth app working on both iPhone and Android devices",
        "Live data syncing, push notifications, and offline-friendly screens",
        "Tested directly on real phones before launch",
        "Full support getting approved on the Apple App Store & Google Play",
      ],
      howWeDoIt: [
        {
          layer: "Phone Experience",
          tools: "React Native • Smooth Touch Controls",
          detail: "Feels fast and natural on every modern phone screen.",
        },
        {
          layer: "Easy Sign-In",
          tools: "OTP / Email Login • Saved Sessions",
          detail: "Customers stay signed in safely without repeated hassle.",
        },
        {
          layer: "Live Cloud Sync",
          tools: "Cloud APIs • Push Alerts",
          detail: "Orders, bookings, and messages update right away.",
        },
        {
          layer: "Store Release",
          tools: "App Store & Google Play Prep",
          detail: "We guide screenshots, builds, and store checks smoothly.",
        },
      ],
      idealFor:
        "Businesses offering customer booking, delivery, loyalty, or field staff mobile tools.",
      typicalTimeline: "6 – 10 weeks",
      image: "/images/services-studio.jpg",
      imageAlt: "Smartphone and silver laptop setup representing mobile app development",
    },
    {
      id: "app-rescue-speed",
      number: "05",
      group: "Software & Apps",
      title: "Website & App Speed Upgrades",
      shortDescription:
        "Fix slow, buggy, or outdated websites and apps so they load fast and work reliably again.",
      summary:
        "Already have a website or app that feels sluggish, breaks on phones, or is full of small bugs? We inspect what is slowing it down, clean up the code, and speed it up without taking your business offline.",
      deliverables: [
        "Full health check covering page speed, bugs, and mobile layout issues",
        "Step-by-step fixes rolled out safely without disrupting live visitors",
        "Security updates and cleanup of broken plugins or old code",
        "Clear notes explaining every improvement we made",
      ],
      howWeDoIt: [
        {
          layer: "Faster Loading",
          tools: "Image & Code Cleanup",
          detail: "Cuts waiting time so visitors stop leaving before the page opens.",
        },
        {
          layer: "Safety Updates",
          tools: "Updated Packages & Clean Forms",
          detail: "Fixes outdated code and protects customer submissions.",
        },
        {
          layer: "Database Tuning",
          tools: "Faster Lookups & Caching",
          detail: "Makes dashboards and search screens respond right away.",
        },
        {
          layer: "Safe Rollout",
          tools: "Staged Testing Before Going Live",
          detail: "Every fix is checked thoroughly before your customers see it.",
        },
      ],
      idealFor:
        "Businesses frustrated with a slow website, recurring app bugs, or an unfinished previous project.",
      typicalTimeline: "2 – 5 weeks",
      image: "/images/why-us.jpg",
      imageAlt: "Minimalist desk representing careful auditing and speed improvements",
    },
    {
      id: "dedicated-product-squad",
      number: "06",
      group: "Software & Apps",
      title: "Monthly Tech & Design Partner",
      shortDescription:
        "Ongoing monthly help for updates, bug fixes, new features, and keeping everything running smoothly.",
      summary:
        "Keep improving your website, app, and marketing pages every month without needing to hire a full in-house department right away. You get a dependable team that already knows your business.",
      deliverables: [
        "Regular monthly updates, new pages, and feature additions",
        "Fast bug fixes, security checks, and uptime monitoring",
        "Design improvements whenever you launch a new offer or service",
        "Direct access to our team with simple weekly updates",
      ],
      howWeDoIt: [
        {
          layer: "Design & Pages",
          tools: "Consistent Brand Layouts",
          detail: "Every new screen matches your brand cleanly.",
        },
        {
          layer: "Ongoing Care",
          tools: "Updates & Security Checks",
          detail: "Keeps everything safe, fast, and up to date every month.",
        },
        {
          layer: "Steady Features",
          tools: "Weekly Priority Tasks",
          detail: "Clear list of what ships this week and what comes next.",
        },
        {
          layer: "Direct Support",
          tools: "Fast Communication",
          detail: "Reach the exact builders working on your account directly.",
        },
      ],
      idealFor:
        "Growing companies with an active website or app that needs steady care and improvements.",
      typicalTimeline: "Flexible monthly plan",
      image: "/images/team-mobile.jpg",
      imageAlt: "Designer and developer collaborating on ongoing monthly updates",
    },
    {
      id: "performance-marketing-paid-ads",
      number: "07",
      group: "Growth & Marketing",
      title: "Performance Marketing (Paid Ads)",
      shortDescription:
        "Running and optimizing lead-generation and sales campaigns on Meta (Instagram/Facebook), Google, and LinkedIn.",
      summary:
        "Reach ready-to-buy customers right where they scroll and search. We plan, launch, and refine ad campaigns on Instagram, Facebook, Google, and LinkedIn focused strictly on bringing real enquiries and sales—not empty likes.",
      deliverables: [
        "Full campaign setup on Meta (Instagram/Facebook), Google Search, or LinkedIn",
        "Clear audience targeting, ad copy, and clean creative direction",
        "Weekly budget and bid tuning to lower your cost per real lead",
        "Clear tracking connecting every ad directly to calls, forms, or sales",
      ],
      howWeDoIt: [
        {
          layer: "Channel Strategy",
          tools: "Meta Ads • Google Search • LinkedIn Ads",
          detail: "Pick the exact platforms where your ideal buyers actually spend time.",
        },
        {
          layer: "Ad Messaging",
          tools: "Clear Hooks • Tested Creatives",
          detail: "Simple, honest ads that speak directly to customer needs.",
        },
        {
          layer: "Weekly Tuning",
          tools: "Pause Weak Ads • Scale Winners",
          detail: "Shift budget toward the ads bringing real enquiries at lower cost.",
        },
        {
          layer: "Lead Quality",
          tools: "Conversion Tracking & CRM Sync",
          detail: "Focus on serious enquiries rather than accidental clicks.",
        },
      ],
      idealFor:
        "Businesses, clinics, B2B teams, and brands that want a steady, measurable flow of new leads.",
      typicalTimeline: "Setup in 1 week • Ongoing monthly",
      image: "/images/topic-digital-marketing.jpg",
      imageAlt: "Digital marketing team planning paid social and Google ad campaigns together",
    },
    {
      id: "seo-local-search",
      number: "08",
      group: "Growth & Marketing",
      title: "SEO & Local Search (Google Business)",
      shortDescription:
        "Helping businesses rank higher on Google Search and Google Maps so local customers find them first.",
      summary:
        "When people nearby search Google for your service, showing up in the top results brings warm, high-trust calls every day. We optimize your website and Google Business Profile so local customers choose you first.",
      deliverables: [
        "Complete Google Business Profile optimization for Google Maps visibility",
        "Clean on-page SEO (titles, headings, speed, and local service pages)",
        "Keyword research focused on real searches local buyers actually type",
        "Simple monthly ranking and call-volume progress summaries",
      ],
      howWeDoIt: [
        {
          layer: "Google Maps",
          tools: "Google Business Profile Optimization",
          detail: "Accurate categories, services, photos, and local signals.",
        },
        {
          layer: "Website SEO",
          tools: "Clean Structure • Fast Mobile Pages",
          detail: "Pages written clearly for both real visitors and Google Search.",
        },
        {
          layer: "Local Content",
          tools: "Service & Area Pages • Helpful Guides",
          detail: "Answers the exact questions customers search before calling.",
        },
        {
          layer: "Monthly Progress",
          tools: "Search Console & Maps Insights",
          detail: "Track search impressions, map clicks, and phone calls clearly.",
        },
      ],
      idealFor:
        "Clinics, local service providers, offices, and regional brands wanting steady organic Google leads.",
      typicalTimeline: "Setup in 2 weeks • Ongoing growth",
      image: "/images/topic-seo-maps.jpg",
      imageAlt: "Marketing specialist analyzing Google Maps rankings and local search growth",
    },
    {
      id: "landing-page-optimization",
      number: "09",
      group: "Growth & Marketing",
      title: "Landing Page & Conversion Optimization",
      shortDescription:
        "Designing focused campaign pages that turn ad clicks into actual calls, form fills, or sales.",
      summary:
        "Sending paid ad traffic to a slow or confusing page wastes your budget. We design fast, focused landing pages tailored to each campaign so more visitors pick up the phone, message you, or fill out your form.",
      deliverables: [
        "Dedicated, mobile-first campaign landing page matched to your ad offer",
        "Clear, persuasive headlines and trust-building page structure",
        "Fast enquiry forms, click-to-call buttons, or WhatsApp booking flows",
        "Built-in speed tuning and click/form tracking from day one",
      ],
      howWeDoIt: [
        {
          layer: "Message Match",
          tools: "Clear Headlines & Simple Offer Flow",
          detail: "Visitors immediately see they landed in the exact right place.",
        },
        {
          layer: "Mobile Ease",
          tools: "Fast Load Time • Easy Buttons",
          detail: "Zero clutter so phone visitors can enquire in under 30 seconds.",
        },
        {
          layer: "Lead Capture",
          tools: "Short Forms • Call & WhatsApp CTAs",
          detail: "Removes extra steps that make interested buyers give up.",
        },
        {
          layer: "Continuous Lift",
          tools: "Testing Headlines & Layouts",
          detail: "Refine sections based on real visitor clicks and form rates.",
        },
      ],
      idealFor:
        "Any business running Google or Meta ads that wants more real leads from the same ad spend.",
      typicalTimeline: "1 – 2 weeks",
      image: "/images/topic-landing-design.jpg",
      imageAlt: "Web designer crafting a clean high-converting landing page on desktop and mobile",
    },
    {
      id: "analytics-lead-tracking",
      number: "10",
      group: "Growth & Marketing",
      title: "Analytics & Lead Tracking",
      shortDescription:
        "Setting up Meta Pixel, Google Analytics, and simple monthly ROI reports so clients see what actually brings revenue.",
      summary:
        "Take the guesswork out of marketing spend. We set up accurate tracking across your website, forms, and ad accounts—and send clear, easy-to-read monthly ROI reports showing exactly what brought paying customers.",
      deliverables: [
        "Clean Google Analytics (GA4) and Google Tag Manager configuration",
        "Meta Pixel & Google Ads conversion tracking for forms, calls, and bookings",
        "Lead source tracking so every enquiry shows which ad or search brought it",
        "Simple monthly ROI report in plain English—no confusing 40-page decks",
      ],
      howWeDoIt: [
        {
          layer: "Website Tracking",
          tools: "Google Analytics (GA4) • Tag Manager",
          detail: "Accurate measurement of visits, button clicks, and form completions.",
        },
        {
          layer: "Ad Platform Signals",
          tools: "Meta Pixel • Google Ads Conversions",
          detail: "Helps ad platforms learn which audiences actually become leads.",
        },
        {
          layer: "Lead Attribution",
          tools: "UTM Tags & Enquiry Tracking",
          detail: "Know whether a customer came from Instagram, Google Maps, or Search.",
        },
        {
          layer: "Monthly ROI View",
          tools: "Simple 1-Page Executive Report",
          detail: "Clear spend, real leads, cost per lead, and next month's plan.",
        },
      ],
      idealFor:
        "Business owners spending on websites or ads who want honest, crystal-clear numbers every month.",
      typicalTimeline: "1 week setup + monthly reports",
      image: "/images/topic-analytics-roi.jpg",
      imageAlt: "Marketing analyst and strategist reviewing conversion charts and monthly ROI reports",
    },
  ] as ServiceItem[],
  scopeEstimator: {
    heading: "Simple Project & Growth Estimator",
    subheading:
      "Pick the software or marketing items you need to get a clear rough timeline, then send your list straight to our team.",
    modules: [
      {
        id: "web-app",
        group: "Software",
        label: "Website or Web App",
        description: "Custom website, dashboards, logins & core pages",
        weeksMin: 2,
        weeksMax: 4,
        sprints: 2,
      },
      {
        id: "mobile-app",
        group: "Software",
        label: "Mobile App (iOS & Android)",
        description: "Phone app connected smoothly to your cloud backend",
        weeksMin: 4,
        weeksMax: 6,
        sprints: 3,
      },
      {
        id: "landing-pages",
        group: "Growth",
        label: "Campaign Landing Pages",
        description: "Focused pages built to turn ad clicks into calls & leads",
        weeksMin: 1,
        weeksMax: 2,
        sprints: 1,
      },
      {
        id: "paid-ads",
        group: "Growth",
        label: "Paid Ads (Meta / Google / LinkedIn)",
        description: "Lead-generation campaigns with weekly optimization",
        weeksMin: 1,
        weeksMax: 1,
        sprints: 1,
      },
      {
        id: "local-seo",
        group: "Growth",
        label: "SEO & Google Business",
        description: "Higher Google Search & Google Maps local visibility",
        weeksMin: 1,
        weeksMax: 2,
        sprints: 1,
      },
      {
        id: "analytics-tracking",
        group: "Growth",
        label: "Analytics & Lead Tracking",
        description: "Meta Pixel, GA4 & simple monthly ROI reporting",
        weeksMin: 1,
        weeksMax: 1,
        sprints: 1,
      },
    ] as ScopeModule[],
  },
};

/** Replacement for removed Process page: Real-World Use Cases */
export const SOLUTIONS_CONTENT = {
  eyebrow: "Use Cases",
  heading: "How Software & Marketing Work Better Together",
  subheading:
    "Most businesses do not just need a website or just an ad campaign—they need both connected smoothly. Explore practical playbooks showing how Libream brings build and growth together.",
  playbooks: [
    {
      id: "local-service-growth",
      eyebrow: "Playbook 01 • Clinics, Offices & Local Services",
      title: "Get Found Locally & Turn Searches Into Booked Calls",
      challenge:
        "Local customers search Google Maps and Instagram every day, yet many businesses lose calls because their Google profile is incomplete or their website is slow on phones.",
      whatWeBuild: [
        "Fast, clear mobile-first website & focused service landing pages",
        "One-tap call, WhatsApp, or simple appointment request forms",
      ],
      howWeGrowIt: [
        "Google Business Profile & local SEO to rank higher on Google Maps",
        "Targeted local Meta & Google Search ads with full call/form tracking",
      ],
      outcome:
        "A steady flow of local phone calls and bookings with a clear monthly report showing exactly where every lead came from.",
      recommendedService: "SEO & Local Search (Google Business)",
      image: "/images/team-mobile.jpg",
      imageAlt: "Team checking mobile booking experience for local business customers",
    },
    {
      id: "startup-launch-engine",
      eyebrow: "Playbook 02 • Startups & New Online Products",
      title: "Launch Your First Web or Mobile App—and Acquire Early Users",
      challenge:
        "Building an app is only step one. Once version one launches, founders need clean landing pages, sign-up tracking, and smart campaigns to bring their first paying customers.",
      whatWeBuild: [
        "Focused v1 web or mobile app with user accounts, dashboards & payments",
        "Dedicated product landing page explaining value clearly in plain English",
      ],
      howWeGrowIt: [
        "Meta, Google, or LinkedIn lead campaigns matched to your target audience",
        "Google Analytics & conversion tracking showing sign-up cost clearly",
      ],
      outcome:
        "A reliable product launched on time, paired with real user acquisition data right from week one.",
      recommendedService: "Web Apps & Startup MVPs",
      image: "/images/team-dashboard.jpg",
      imageAlt: "Builder working on a clean web application dashboard and live metrics",
    },
    {
      id: "ops-and-lead-system",
      eyebrow: "Playbook 03 • Growing Teams & B2B Businesses",
      title: "Replace Spreadsheets & Track Every Lead Through to Sale",
      challenge:
        "Enquiries arrive from ads, websites, and calls, then get lost in messy spreadsheets or WhatsApp chats—making it impossible to know which marketing actually brings revenue.",
      whatWeBuild: [
        "Custom internal lead & operations portal tailored to your sales workflow",
        "Automated connections linking website forms, Meta Pixel, CRM, and billing",
      ],
      howWeGrowIt: [
        "Landing page conversion upgrades & targeted LinkedIn / Google campaigns",
        "Simple monthly ROI reports tying ad spend directly to closed deals",
      ],
      outcome:
        "Faster staff follow-ups, zero lost enquiries, and total clarity on what grows your bottom line.",
      recommendedService: "Business Portals & Internal Tools",
      image: "/images/team-collab.jpg",
      imageAlt: "Two Libream team members mapping a clean business portal and lead workflow",
    },
  ] as SolutionPlaybook[],
};

/** Rewritten Why Us: 100% focused on Libream's own standards (ZERO mention of others/competitors) */
export const WHY_US_CONTENT = {
  eyebrow: "The Libream Way",
  heading: "Built With Care. Connected to Real Business Growth.",
  subheading:
    "When you work with Libream, you get one dedicated team focused on clear communication, fast reliable software, honest marketing tracking, and long-term support.",
  stages: [
    {
      number: "01",
      title: "Understand",
      summary: "We listen to your business goals and write a clear, simple plan.",
    },
    {
      number: "02",
      title: "Design",
      summary: "We craft clean, welcoming screens built first for real phone users.",
    },
    {
      number: "03",
      title: "Build",
      summary: "We write clean, fast software and share working previews every week.",
    },
    {
      number: "04",
      title: "Launch",
      summary: "We handle hosting, domains, speed checks, and tracking smoothly.",
    },
    {
      number: "05",
      title: "Grow",
      summary: "We help bring customers through SEO, ads, landing pages & care.",
    },
  ] as WhyUsStage[],
  pillars: [
    {
      id: "one-roof",
      number: "01",
      title: "Software & Growth Under One Roof",
      shortTag: "Connected Strategy",
      summary:
        "Your website, landing pages, mobile app, SEO, paid ads, and analytics are planned together by one team—so every piece supports the next smoothly.",
      points: [
        "Landing pages match your ad campaigns word-for-word",
        "Meta Pixel, Google Analytics, and lead forms work cleanly from day one",
        "One point of contact instead of juggling separate technical and marketing tasks",
      ],
    },
    {
      id: "plain-clarity",
      number: "02",
      title: "Clear Words, Honest Timelines & Weekly Previews",
      shortTag: "Zero Confusion",
      summary:
        "We explain every step in plain everyday English—no confusing technical talk, no hidden surprises, and live links every week so you see real progress.",
      points: [
        "Written scope and timeline agreed upon before work starts",
        "Weekly preview links you can open on your laptop or phone",
        "Simple monthly ROI reports showing real leads and clear next steps",
      ],
    },
    {
      id: "built-to-last",
      number: "03",
      title: "Fast, Reliable & Mobile-Ready by Default",
      shortTag: "Everyday Quality",
      summary:
        "Every site and app we build is tuned to open quickly, stay secure, look great on phones, and remain easy to update as your business grows.",
      points: [
        "Tested directly on real mobile devices and modern browsers",
        "Clean security setup, safe customer logins, and automatic backups",
        "Organized code that grows smoothly when you add new services",
      ],
    },
    {
      id: "long-term-care",
      number: "04",
      title: "Real Support After You Go Live",
      shortTag: "Ongoing Partnership",
      summary:
        "Launching your website, app, or ad campaign is just the start. We stay available to help refine pages, optimize ads, fix issues quickly, and build what comes next.",
      points: [
        "Smooth post-launch monitoring and fast support responses",
        "Ongoing campaign tuning and landing page improvements",
        "Flexible monthly support whenever your team wants to keep expanding",
      ],
    },
  ] as WhyUsPillar[],
  craftPhotos: [
    {
      id: "why-studio-1",
      src: "/images/why-us.jpg",
      alt: "Clean sunlit desk representing careful planning and focus at Libream",
      caption: "Focused planning and honest scopes before any build begins.",
    },
    {
      id: "why-studio-2",
      src: "/images/connect-studio.jpg",
      alt: "Calm sunlit Libream workspace ready for client collaboration",
      caption: "A dependable studio team you can reach directly within 24 hours.",
    },
  ] as StudioPhoto[],
};

export const LAB_CONTENT = {
  eyebrow: "Our Lab",
  heading: "Simple Cloud Tools We Are Building In-House",
  subheading:
    "Alongside client projects and growth campaigns, Libream spends dedicated time building our own practical cloud tools for everyday work. We are in our early building phase—focused on clean, useful apps rather than hype.",
  tools: [
    {
      id: "lab-cloud-01",
      label: "Upcoming Libream Cloud Tool — 01",
      badge: "In Progress",
      focusArea: "Calm Daily Workspace",
      summary:
        "A fast, lightweight browser app that keeps daily team notes, quick handoffs, and priority checklists in one neat place without clutter.",
      behindTheScenes:
        "Built to open instantly in your browser so small teams and solo founders can organize their day in seconds.",
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Core Build", state: "done" },
        { label: "Early Access", state: "next" },
      ],
      capabilities: [
        "Clean, distraction-free screens that open right away",
        "Built for small teams who want something simpler than heavy trackers",
        "Opening soon for early testers on our waitlist",
      ],
      image: "/images/topic-lab-workspace.jpg",
      imageAlt: "Software builder working on Libream upcoming cloud workspace tool",
    },
    {
      id: "lab-cloud-02",
      label: "Upcoming Libream Cloud Tool — 02",
      badge: "In Progress",
      focusArea: "Client & Task Clarity",
      summary:
        "A straightforward browser tool for tracking recurring tasks, client deliverables, and quick approvals without endless email chains.",
      behindTheScenes:
        "Inspired directly by how our own team keeps projects organized and transparent for clients every week.",
      milestones: [
        { label: "Planning", state: "done" },
        { label: "Core Build", state: "done" },
        { label: "Early Access", state: "next" },
      ],
      capabilities: [
        "Simple shared status pages clients can check anytime",
        "Helpful reminders instead of noisy alert overload",
        "Clean history of approved tasks and milestones",
      ],
      image: "/images/topic-lab-tasks.jpg",
      imageAlt: "Two product builders testing Libream upcoming cloud task tracker on laptop and tablet",
    },
  ] as LabTool[],
  waitlist: {
    title: "Get Early Access When We Launch",
    subtitle:
      "Leave your email below and we will send you a single invite as soon as our first Libream lab tools are ready to try.",
    placeholder: "you@company.com",
    buttonLabel: "Join Waitlist",
  },
};

/** Professional Careers / Build With Us — NO mandatory role picker before applying */
export const BUILD_WITH_US_CONTENT = {
  eyebrow: "Careers at Libream",
  heading: "Join a Calm, Caring Team Building Useful Work",
  subheading:
    "We are a small, growing team creating custom websites, apps, marketing growth systems, and our own cloud tools. If you take pride in doing clear, thoughtful work, we would love to meet you.",
  photos: [
    {
      id: "bwu-1",
      src: "/images/team-collab.jpg",
      alt: "Libream builders collaborating side by side at a studio desk",
      caption: "Open, respectful teamwork without layers of bureaucracy.",
    },
    {
      id: "bwu-2",
      src: "/images/studio-ai-pipeline.jpg",
      alt: "Focused modern workspace inside the Libream studio",
      caption: "Protected quiet time to do deep, high-quality work.",
    },
    {
      id: "bwu-3",
      src: "/images/team-mobile.jpg",
      alt: "Designer and developer reviewing mobile layouts together",
      caption: "Design, software, and growth people working together closely.",
    },
  ] as StudioPhoto[],
  values: [
    {
      title: "Pride in Every Detail",
      detail:
        "We care about clean screens, fast websites, honest ad reports, and dependable code that makes clients happy.",
    },
    {
      title: "Clear Ownership & Trust",
      detail:
        "We work in a calm, remote-friendly rhythm where everyone knows their goals and has space to do their best work.",
    },
    {
      title: "Learn Across Products & Growth",
      detail:
        "Work on real client projects alongside our own upcoming Libream software tools as the studio grows.",
    },
  ],
  openAreas: [
    {
      id: "web-app-developers",
      title: "Web & App Developers",
      department: "Engineering",
      type: "Full-Time / Project",
      location: "Remote • India & Global",
      summary:
        "Build fast, clean websites, web apps, and mobile apps using modern JavaScript, TypeScript, React, or Next.js.",
    },
    {
      id: "ui-ux-designers",
      title: "UI/UX & Web Designers",
      department: "Design",
      type: "Full-Time / Project",
      location: "Remote • India & Global",
      summary:
        "Design simple, trustworthy websites, mobile screens, and campaign landing pages in Figma.",
    },
    {
      id: "growth-marketing",
      title: "Performance Marketers & SEO Specialists",
      department: "Growth",
      type: "Full-Time / Project",
      location: "Remote • India & Global",
      summary:
        "Plan and optimize Meta, Google, and LinkedIn campaigns, local Google SEO, and clear client ROI tracking.",
    },
    {
      id: "general-application",
      title: "Open / General Application",
      department: "Studio",
      type: "Flexible",
      location: "Remote • India & Global",
      summary:
        "Do not see your exact title listed? Introduce yourself anyway—we always welcome thoughtful builders and creators.",
    },
  ] as OpenArea[],
};

export const CONTACT_CONTENT = {
  eyebrow: "Get in Touch",
  heading: "Tell Us About Your Website, App, or Growth Goals",
  subheading:
    "Choose what you need help with below and share a few quick details. Our team will reply within 24 hours with clear next steps and an honest plan.",
  timelines: ["As Soon As Possible", "1–2 Months", "Ongoing Monthly"] as const,
  budgets: [
    "Under $1,500",
    "$1,500 – $5,000",
    "$5,000 – $15,000",
    "$15,000+",
    "Not sure yet",
  ] as const,
  studioImage: "/images/connect-studio.jpg",
  studioImageAlt: "Bright minimalist Libream workspace ready for client discussions",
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
