export type NavLink = {
  label: string;
  href: string;
  id: string;
};

export type Capability = {
  index: string;
  title: string;
  description: string;
};

export type Metric = {
  lead: string;
  rest: string;
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
};

export type StackCategory = "mobile" | "web" | "backend";

export type StackTool = {
  name: string;
  category: StackCategory;
  usage: string;
};

export type StackFilter = {
  id: "all" | StackCategory;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Hobby = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  summary: string;
  detail: string;
  meta: string[];
};

/**
 * Single source of truth for all personal copy, links, and section content.
 * Update values here — no component changes required.
 */
export const profile = {
  name: "Rahi Rahman",
  logo: "RAHI",
  role: "Independent Software Developer",
  siteUrl: "https://rahirahman.site",
  // Update to the inbox you actually want to publish.
  email: "hello@rahirahman.site",
  availability: "Available for Projects",
  headline: ["Building the", "Future of", "Development."],
  bio: "Independent software developer crafting native Android apps, Flutter products, and modern full-stack web platforms.",
  location: {
    city: "Pabna",
    region: "Rajshahi Division",
    countryName: "Bangladesh",
    country: "BD",
    timeZone: "Asia/Dhaka",
    label: "Pabna, BD · GMT+6",
  },
  nav: [
    { label: "Work", href: "/#work", id: "work" },
    { label: "Process", href: "/#process", id: "process" },
    { label: "About", href: "/#about", id: "about" },
    { label: "Hobbies", href: "/#hobbies", id: "hobbies" },
    { label: "Stack", href: "/#stack", id: "stack" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ] satisfies NavLink[],
  marquee: [
    "Kotlin",
    "Flutter",
    "Dart",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Firebase",
    "Tailwind CSS",
    "REST & Push APIs",
  ],
  work: {
    label: "Selected Work",
    heading: "Shipped Products",
    countLabel: "04 Projects",
  },
  manifesto: {
    label: "Manifesto",
    index: "01",
    statement:
      "I architect fast mobile apps, resilient web backends, and clean interfaces engineered to hold up in real production.",
    accentWords: [
      "mobile",
      "apps",
      "web",
      "backends",
      "real",
      "production",
    ],
  },
  capabilitiesSection: {
    label: "Capabilities",
    heading: "What I Build",
  },
  capabilities: [
    {
      index: "01.",
      title: "Native & Cross-Platform Mobile",
      description:
        "Production-grade Kotlin and Flutter applications engineered for performance, smooth gesture animations, and Google Play delivery.",
    },
    {
      index: "02.",
      title: "Full-Stack Web Platforms",
      description:
        "Fast Next.js storefronts, real-time operational admin dashboards, authentication flows, and serverless Node.js APIs.",
    },
    {
      index: "03.",
      title: "End-to-End Product Shipping",
      description:
        "Complete execution from clean UI systems and payment gateway integration to Play Console release, production deployment, and launch readiness.",
    },
  ] satisfies Capability[],
  process: {
    label: "Engineering Process",
    index: "02",
    heading: ["From architecture", "to production."],
    intro:
      "Four deliberate phases. Each one produces something concrete you can review before the next begins.",
    steps: [
      {
        index: "01.",
        title: "System Architecture",
        description:
          "Every build starts with the data model, user roles, and constraints mapped before a single screen is drawn. I choose the stack that keeps the product small, predictable, and easy to extend.",
        deliverables: [
          "Data model & access rules",
          "Stack and infrastructure plan",
          "Milestone roadmap",
        ],
      },
      {
        index: "02.",
        title: "Interface Craft",
        description:
          "Interfaces are designed as systems: solid surfaces, clear hierarchy, fluid motion, and states that stay legible on small screens. Every interaction is built to feel intentional, not decorative.",
        deliverables: [
          "UI system & design tokens",
          "Responsive screen flows",
          "Motion & interaction spec",
        ],
      },
      {
        index: "03.",
        title: "Full-Stack Engineering",
        description:
          "Clients, APIs, and data layers are built together so features move from mockup to working flow without hand-off gaps. Mobile apps, admin consoles, and payment rails share one clean contract.",
        deliverables: [
          "Mobile app or web frontend",
          "API & admin console",
          "Auth, payments & integrations",
        ],
      },
      {
        index: "04.",
        title: "Production Ship",
        description:
          "Launch is part of the build, not an afterthought. I handle deployment, environment configuration, release checks, and the handover notes that keep the product maintainable after day one.",
        deliverables: [
          "Play release & deploy setup",
          "QA & performance pass",
          "Handover & documentation",
        ],
      },
    ] satisfies ProcessStep[],
  },
  about: {
    label: "About",
    heading: "Product-first engineering.",
    portrait: {
      src: "/rahi.webp",
      alt: "Rahi Rahman, independent software developer studio portrait",
      caption: "FIG. 01 // RAHI RAHMAN — PABNA, BD",
    },
    idCard: {
      edition: "Personal Edition / 01",
      name: "Rahi Rahman.",
      role: "Independent Software Developer",
      secondary: "Mobile & Full-Stack Builder",
      pill: "Design. Build. Ship.",
      hint: "Grab, drag & fling card",
      alt: "Rahi Rahman — Personal Edition hanging ID badge",
    },
    workspace: {
      src: "/rahi2.webp",
      alt: "Rahi Rahman working on mobile and web code at a minimalist dark desk setup",
      caption: "FIG. 02 // WORKSPACE",
      status: "Active",
    },
    paragraphs: [
      "I am Rahi Rahman, an independent software developer based in Pabna, Bangladesh. I design and ship mobile apps and web platforms end to end — from the first interface decision to the production release.",
      "My work sits where product thinking meets practical engineering: native Android in Kotlin, cross-platform apps in Flutter, and full-stack platforms on Next.js, Firebase, and modern deployment tooling. Every product I ship starts as a real problem worth solving, and it goes live with the same level of care.",
    ],
    metrics: [
      { lead: "04", rest: "Flagship Products" },
      { lead: "Mobile +", rest: "Web Platforms" },
      { lead: "End-to-End", rest: "Product Delivery" },
    ] satisfies Metric[],
    howIWork: {
      label: "How I Work",
      title: "Clean systems, shipped fast.",
      paragraphs: [
        "I keep interfaces solid and readable, architecture predictable, and release cycles short. Fewer moving parts, clear ownership of every layer, and software that still makes sense six months after launch.",
      ],
      principles: ["Architecture first", "Solid surfaces", "Ship-ready"],
    },
  },
  hobbies: {
    label: "Off the Clock // Beyond Code",
    index: "03",
    heading: "Outside the editor.",
    note: "The habits and obsessions that keep the engineering sharp — from clutch esports decisions to late-night prototypes.",
    items: [
      {
        id: "esports",
        index: "01",
        kicker: "Featured Focus",
        title: "Competitive Gaming & Free Fire Esports",
        summary:
          "Competitive Free Fire play and a deep interest in the Free Fire Esports ecosystem.",
        detail:
          "Tournament strategy, squad coordination, and clutch decision-making under pressure — competitive gaming keeps my problem-solving fast, calm, and pattern-aware when I return to software engineering.",
        meta: ["FREE FIRE", "ESPORTS STRATEGY", "COMPETITIVE PLAY"],
      },
      {
        id: "motion",
        index: "02",
        kicker: "Motion Study",
        title: "UI Motion & Interaction Lab",
        summary:
          "Experimenting with physics-based micro-interactions, smooth transitions, and clean interface choreography outside client work.",
        detail:
          "Small self-directed studies in spring systems, drag physics, and transition timing — the same experiments that make production interfaces feel deliberate instead of decorative.",
        meta: ["PHYSICS", "MICRO-INTERACTIONS"],
      },
      {
        id: "tinkering",
        index: "03",
        kicker: "Late-Night Builds",
        title: "Rapid Product Tinkering",
        summary:
          "Turning spontaneous late-night ideas into working prototypes and exploring emerging developer workflows.",
        detail:
          "A random idea usually becomes a rough build before the week ends: quick scripts, new tooling, and small product experiments that keep my workflow current.",
        meta: ["PROTOTYPING", "DEV WORKFLOWS"],
      },
      {
        id: "recharge",
        index: "04",
        kicker: "Mental Reset",
        title: "Offline Recharge & Exploration",
        summary:
          "Stepping away from screens for local exploration, coffee, and a mental reset to keep creative focus sharp.",
        detail:
          "Long walks, local exploration, and a good cup of coffee reset my attention. The best architecture decisions often arrive when I am nowhere near a keyboard.",
        meta: ["LOCAL WALKS", "COFFEE", "RESET"],
      },
    ] satisfies Hobby[],
  },
  stackSection: {
    label: "Tech Stack",
    index: "04",
    heading: "Tools I reach for.",
    note: "A focused toolkit — chosen for reliability in production, not for novelty.",
    filters: [
      { id: "all", label: "All" },
      { id: "mobile", label: "Mobile" },
      { id: "web", label: "Web" },
      { id: "backend", label: "Backend & Payments" },
    ] satisfies StackFilter[],
    tools: [
      {
        name: "Flutter",
        category: "mobile",
        usage: "Cross-platform Android apps with one codebase and native-feeling motion.",
      },
      {
        name: "Dart",
        category: "mobile",
        usage: "Typed application logic, state management, and platform integrations for Flutter.",
      },
      {
        name: "Kotlin",
        category: "mobile",
        usage: "Native Android features, input methods, and performance-critical components.",
      },
      {
        name: "Next.js",
        category: "web",
        usage: "Server-rendered storefronts, admin consoles, and fast marketing surfaces.",
      },
      {
        name: "TypeScript",
        category: "web",
        usage: "Shared types across clients and APIs so interfaces stay honest.",
      },
      {
        name: "React",
        category: "web",
        usage: "Interactive dashboards, forms, and component systems with predictable state.",
      },
      {
        name: "Tailwind CSS",
        category: "web",
        usage: "Token-driven layouts that stay consistent from 375px to desktop.",
      },
      {
        name: "Node.js",
        category: "backend",
        usage: "Serverless APIs, webhook handlers, and background notification fan-out.",
      },
      {
        name: "Firebase",
        category: "backend",
        usage: "Auth, Firestore, Cloud Messaging, and real-time sync for live products.",
      },
      {
        name: "REST & Push APIs",
        category: "backend",
        usage: "Clean REST contracts, webhook ingestion, and FCM push delivery.",
      },
    ] satisfies StackTool[],
  },
  faq: {
    label: "FAQ",
    index: "05",
    heading: "Working together.",
    note: "Straight answers to the questions that usually come before a first call.",
    items: [
      {
        question: "What kinds of products do you build?",
        answer:
          "Mobile apps, full-stack web platforms, and the admin tools and backends behind them. Most work falls into one of three shapes: a Flutter or native Android product, a Next.js storefront or operations console, or a connected system that combines both.",
      },
      {
        question: "Do you handle both mobile apps and web admin panels or backends?",
        answer:
          "Yes. I build the client apps and the web side as one system — shared data models, role-based access, APIs, and admin dashboards — so the product behaves consistently wherever it is used.",
      },
      {
        question: "How long does a typical project take, and how are milestones handled?",
        answer:
          "Scope decides the timeline. A focused storefront or single-purpose app usually takes a few weeks, while a multi-role platform with payments and real-time features runs longer. Work is split into clear milestones — architecture, interface, build, and launch — so you always know what is shipping next.",
      },
      {
        question: "Can you integrate local and international payment gateways?",
        answer:
          "Yes. I have integrated local card and mobile-banking payment gateways for Bangladesh storefronts, and I can wire up international providers such as Stripe or PayPal depending on the market and currency requirements.",
      },
      {
        question: "How do we start a project together?",
        answer:
          "Send a short note on WhatsApp or email with the problem, your timeline, and any constraints you already know. I will reply with clarifying questions, a suggested scope, and the next practical step.",
      },
    ] satisfies FaqItem[],
  },
  contact: {
    label: "Contact",
    heading: ["Let's build", "something solid."],
    note: "Open to freelance work, custom product builds, and long-term collaborations. Share the idea, the timeline, or the problem — I will take it from there.",
    channels: {
      whatsapp: {
        label: "WhatsApp",
        display: "+880 1336-166870",
        cta: "Message on WhatsApp",
        href: "https://wa.me/8801336166870?text=Hi%20Rahi%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
      },
      email: {
        label: "Email",
        display: "hello@rahirahman.site",
        cta: "Send an Email",
        href: "mailto:hello@rahirahman.site",
      },
      facebook: {
        label: "Facebook",
        display: "facebook.com/rahi.rahman.f.m02",
        cta: "Open Facebook",
        href: "https://www.facebook.com/rahi.rahman.f.m02",
      },
    },
  },
  footer: {
    wordmark: "RAHI RAHMAN",
    copyright: "© 2026 Rahi Rahman",
    backToTop: "Back to Top",
  },
  theme: {
    storageKey: "rahi-theme",
  },
} as const;
