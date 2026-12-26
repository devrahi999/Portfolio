export type ProjectPillar = {
  title: string;
  body: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectGalleryItem = {
  /** Artboard id rendered by ProjectMockup when no real screenshot is set. */
  id: string;
  caption: string;
  /**
   * Drop a real screenshot into `public/images/projects/<slug>/` and set the
   * path here (e.g. "/images/projects/teamops/attendance.webp"). When null,
   * the built-in obsidian/emerald mockup artboard is rendered instead.
   */
  image: string | null;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** One-line description shown in the Selected Work index. */
  tagline: string;
  /** Two-line summary shown on the case study header. */
  summary: string;
  stack: string[];
  year: string;
  role: string;
  platform: string;
  links: {
    live?: string;
  };
  /**
   * Static monospace badge rendered instead of an external link for projects
   * that ship as apps only (no public web destination).
   */
  badge?: string;
  /**
   * Drop a real cover screenshot into `public/images/projects/<slug>/` and set
   * the path here (e.g. "/images/projects/teamops/cover.webp"). When null, the
   * built-in obsidian/emerald mockup artboard is rendered instead.
   */
  coverImage: string | null;
  overview: {
    paragraphs: string[];
    challengeIntro: string;
    challenges: string[];
  };
  architecture: {
    paragraphs: string[];
    pillars: ProjectPillar[];
  };
  features: ProjectFeature[];
  gallery: ProjectGalleryItem[];
};

export const projects: Project[] = [
  {
    slug: "teamops",
    index: "01",
    title: "TeamOPS",
    tagline: "Workforce, attendance, team chat, and payroll operations suite.",
    summary:
      "A workforce operations suite that brings attendance, team chat, and payroll into one place — a Flutter app for staff and a Next.js admin console for the people running the floor.",
    stack: ["Flutter", "Next.js", "Firebase", "REST APIs"],
    year: "2026",
    role: "Product Design & Full-Stack Development",
    platform: "Android · Web Admin",
    links: {
      live: "https://teamops-test.vercel.app",
    },
    coverImage: null,
    overview: {
      paragraphs: [
        "Small teams were running attendance on paper, payroll on spreadsheets, and shift updates over scattered chat threads. TeamOPS replaces that with one operations layer: staff check in from their phones, managers see who is on the floor in real time, and payroll is calculated from verified attendance records rather than memory.",
        "The product is split by role. Staff get a fast Flutter app for check-in, leave, and team chat. Managers and admins get a Next.js console for rosters, records, and payroll runs — all reading from the same Firebase project.",
      ],
      challengeIntro:
        "Three constraints shaped the build more than anything else:",
      challenges: [
        "An attendance flow that stays usable on low-end Android devices and unreliable networks.",
        "Keeping chat, attendance, and payroll consistent when several managers edit records at once.",
        "Making payroll transparent — every figure traceable back to a check-in, leave request, or adjustment.",
      ],
    },
    architecture: {
      paragraphs: [
        "The staff app is built in Flutter against Firebase Authentication and Cloud Firestore, with offline-first local caching so attendance can be recorded and synced later. The admin console is a Next.js application that shares the same Firestore schema and role-based security rules.",
        "Payroll is computed server-side from attendance and leave records, so the numbers cannot drift between the app and the console.",
      ],
      pillars: [
        {
          title: "Shared data model",
          body: "Firestore collections and security rules are designed once for both the Flutter client and the Next.js console.",
        },
        {
          title: "Role-based access",
          body: "Staff, managers, and admins only ever receive the data they need — enforced by Firebase rules, not just by UI.",
        },
        {
          title: "Offline-tolerant writes",
          body: "Check-ins are cached locally and reconciled when a connection returns, with clear sync states for the user.",
        },
      ],
    },
    features: [
      {
        title: "Attendance & check-in",
        description: "One-tap check-in and check-out with a live daily roster and full history.",
      },
      {
        title: "Team chat",
        description: "Shift-level conversations attached to the teams and schedules they belong to.",
      },
      {
        title: "Payroll runs",
        description: "Payroll calculated from verified hours, leave, and adjustments — ready for review.",
      },
      {
        title: "Leave requests",
        description: "Requests routed to managers with status tracking and payroll awareness.",
      },
      {
        title: "Live admin console",
        description: "A Next.js dashboard for rosters, records, and payroll management.",
      },
      {
        title: "Role-based access",
        description: "Separate permissions for staff, managers, and administrators.",
      },
    ],
    gallery: [
      {
        id: "attendance",
        caption: "Attendance — check-in ring and weekly hours",
        image: null,
      },
      {
        id: "chat",
        caption: "Team chat — shift-level channels",
        image: null,
      },
    ],
  },
  {
    slug: "wearix",
    index: "02",
    title: "Wearix",
    tagline:
      "Full-stack e-commerce storefront and operations admin platform with card and mobile banking payments.",
    summary:
      "A complete online storefront for a clothing label: a fast Next.js storefront, an operations admin for orders and inventory, and checkout that accepts cards and mobile banking through a secure local payment gateway.",
    stack: ["Next.js", "Firebase", "Tailwind CSS", "Payment Gateway"],
    year: "2026",
    role: "Design & Full-Stack Development",
    platform: "Web · Storefront + Admin",
    links: {
      live: "https://wearixbd.store",
    },
    coverImage: null,
    overview: {
      paragraphs: [
        "Wearix needed to move from manual order-taking in social inboxes to a real online store without losing the speed and personal feel of how it already sold. The storefront is built for quick browsing — clear product imagery, honest pricing, and a checkout that finishes in a few taps.",
        "Behind it sits an admin platform for the team: order status, stock levels, and product management in one place, so the storefront and the back office never disagree about what is in stock.",
      ],
      challengeIntro:
        "The commerce requirements that drove the architecture:",
      challenges: [
        "A checkout that supports cards and local mobile banking through one reliable flow.",
        "Keeping stock accurate during flash sales when several orders land at once.",
        "An admin surface simple enough for a small retail team to run daily without training.",
      ],
    },
    architecture: {
      paragraphs: [
        "The storefront and admin console live in one Next.js codebase styled with Tailwind CSS. Catalog, orders, and inventory live in Firebase, while server-side routes handle payment initiation, verification, and webhook callbacks from the payment gateway.",
        "Order creation and stock reservation are handled together so a paid order can never oversell a product, even when two customers check out at the same time.",
      ],
      pillars: [
        {
          title: "Payment integrity",
          body: "Server-side payment verification and idempotent callbacks ensure an order is marked paid exactly once.",
        },
        {
          title: "Transactional stock",
          body: "Stock is reserved and decremented in the same transaction as order creation, so overselling is not possible.",
        },
        {
          title: "Unified codebase",
          body: "Storefront and admin share types, design tokens, and data access inside a single Next.js project.",
        },
      ],
    },
    features: [
      {
        title: "Storefront",
        description: "Category browsing, product pages, search, and a fast cart experience.",
      },
      {
        title: "Card & mobile banking checkout",
        description: "Secure checkout with card and mobile banking options in one flow.",
      },
      {
        title: "Order management",
        description: "An order queue with statuses from placed to delivered.",
      },
      {
        title: "Inventory control",
        description: "Stock updates with low-stock visibility across variants.",
      },
      {
        title: "Product admin",
        description: "Create and edit products, pricing, imagery, and collections.",
      },
      {
        title: "Verified payments",
        description: "Server-side payment validation before an order is confirmed.",
      },
    ],
    gallery: [
      {
        id: "checkout",
        caption: "Checkout — payment method selection",
        image: null,
      },
      {
        id: "admin",
        caption: "Operations admin — order queue and stock",
        image: null,
      },
    ],
  },
  {
    slug: "nearwaves",
    index: "03",
    title: "NearWaves",
    tagline:
      "Real-time Flutter proximity messaging app backed by a serverless Node.js push-notification engine.",
    summary:
      "A proximity messaging app that connects people nearby in real time — discoverable only when they choose to be — with a serverless Node.js notification engine fanning events out to devices.",
    stack: ["Flutter", "Node.js", "Firebase Admin", "FCM Push"],
    year: "2026",
    role: "Product Design & Engineering",
    platform: "Android · Serverless Backend",
    links: {},
    badge: "MOBILE APP · FLUTTER",
    coverImage: null,
    overview: {
      paragraphs: [
        "NearWaves is built around a simple idea: conversations should start with where you are, not with a phone number. Users opt in, see who is nearby on a live view, and open a channel instantly. Presence is privacy-first — nothing is shared unless the user turns it on.",
        "The hard part is not the map; it is delivery. Messages and proximity events have to reach subscribers quickly through push notifications without maintaining a dedicated server.",
      ],
      challengeIntro:
        "What made this product an engineering problem rather than a chat clone:",
      challenges: [
        "Real-time presence updates without draining device batteries or hammering the backend.",
        "Delivering messages when the app is closed through reliable push notifications.",
        "Keeping location sharing strictly opt-in, short-lived, and easy to revoke.",
      ],
    },
    architecture: {
      paragraphs: [
        "The Flutter client talks to Firebase for authentication, message storage, and presence. A serverless Node.js service uses the Firebase Admin SDK to listen for new messages and proximity events and dispatches push notifications through Firebase Cloud Messaging.",
        "Presence is published as short-lived sessions that expire automatically, so the nearby list is always current and stale locations disappear without manual cleanup.",
      ],
      pillars: [
        {
          title: "Serverless fan-out",
          body: "A serverless Node.js service handles notification fan-out on demand — no idle servers to pay for.",
        },
        {
          title: "Expiring presence",
          body: "Nearby sessions carry short time-to-live windows; leaving the app removes you from discovery.",
        },
        {
          title: "Firebase Admin",
          body: "Server-side access to messaging and device tokens with scoped credentials.",
        },
      ],
    },
    features: [
      {
        title: "Nearby discovery",
        description: "A live view of opted-in users within your chosen radius.",
      },
      {
        title: "Real-time messaging",
        description: "Instant one-to-one channels over Firebase.",
      },
      {
        title: "Push notifications",
        description: "Message and proximity alerts delivered through FCM even when the app is closed.",
      },
      {
        title: "Privacy controls",
        description: "Location sharing is opt-in, pausable, and expires automatically.",
      },
      {
        title: "Presence sessions",
        description: "Short-lived presence that reflects who is actually nearby right now.",
      },
      {
        title: "Serverless backend",
        description: "A lightweight Node.js engine that scales to zero when idle.",
      },
    ],
    gallery: [
      {
        id: "nearby",
        caption: "Nearby — proximity radar and active sessions",
        image: null,
      },
      {
        id: "chat",
        caption: "Messages — real-time conversation",
        image: null,
      },
    ],
  },
  {
    slug: "sharely",
    index: "04",
    title: "ShareLy",
    tagline:
      "High-speed native Android file sharing in 100% original quality — offline and online, with no app needed on the receiving device.",
    summary:
      "High-speed native Android file-sharing app for transferring apps, files, photos, and videos in 100% original quality—both offline and online, without requiring the receiving device to install the app.",
    stack: ["Kotlin", "Android", "Wi-Fi Direct / Local Server", "Zero-Compression"],
    year: "2026",
    role: "Android Engineering & Product Design",
    platform: "Android · Native (Kotlin)",
    links: {},
    badge: "NATIVE ANDROID APP · KOTLIN",
    coverImage: null,
    overview: {
      paragraphs: [
        "Moving large files between phones is still surprisingly painful. Messaging apps compress photos and videos, Bluetooth crawls on anything large, and cloud drives turn a local transfer into a data plan problem. ShareLy is a native Android app built to move apps, files, photos, and videos at full local speed — with zero compression and no quality loss.",
        "The sender starts a transfer queue, picks the files, and either shares a local link for nearby devices or uses an online sharing workflow when the receiver is remote. The receiver never has to install ShareLy: any phone or laptop opens the link or scans the QR code in a browser and downloads the original files directly.",
      ],
      challengeIntro:
        "Three product constraints shaped the engineering:",
      challenges: [
        "Preserving 100% original quality for APKs, 4K video, high-resolution photos, and documents with zero compression.",
        "Working fully offline over Wi-Fi Direct / a local server while still supporting flexible online sharing workflows.",
        "Letting any other phone or laptop receive files directly without downloading or installing the app.",
      ],
    },
    architecture: {
      paragraphs: [
        "ShareLy is written in Kotlin as a native Android application. In local mode the sender runs a lightweight HTTP file server over Wi-Fi Direct or a local hotspot, streams each file byte-for-byte without transcoding, and exposes the queue through an on-device web receiver that any browser can open via QR code or short link.",
        "A transfer manifest tracks each file's name, MIME type, size, and integrity checksum, so the receiver gets the exact original bytes and a live queue state. Online mode keeps the same manifest and receiver page but routes the transfer through a remote link for devices that are not on the same network.",
      ],
      pillars: [
        {
          title: "Zero-compression streaming",
          body: "Every file is streamed byte-for-byte with integrity checks — no transcoding, no resizing, no quality loss.",
        },
        {
          title: "Offline + online transport",
          body: "Wi-Fi Direct / local server powers fast offline transfers; online links cover receivers who are not nearby.",
        },
        {
          title: "App-free receiver",
          body: "Only the sender needs ShareLy. Receivers use a browser via QR code or link on any phone or laptop.",
        },
      ],
    },
    features: [
      {
        title: "Full original quality",
        description:
          "APKs, apps, 4K videos, high-res photos, and documents transfer with zero compression or quality loss.",
      },
      {
        title: "Offline & online modes",
        description:
          "High-speed local transfers without mobile data, plus flexible online sharing workflows.",
      },
      {
        title: "Zero-app receiver",
        description:
          "Even fully offline, only the sender needs ShareLy — any phone or laptop receives files in a browser.",
      },
      {
        title: "App & APK sharing",
        description:
          "Send installable apps directly at their full original size with no repackaging.",
      },
      {
        title: "Wi-Fi Direct local server",
        description:
          "A native Kotlin transfer engine streams large files at local-network speed.",
      },
      {
        title: "Live transfer queue",
        description:
          "Real-time progress, speed, and per-file status for every item in the queue.",
      },
    ],
    gallery: [
      {
        id: "transfer",
        caption: "Transfer queue — full-quality local transfer in progress",
        image: null,
      },
      {
        id: "receiver",
        caption: "Web receiver — QR link and app-free download list",
        image: null,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % projects.length;
  return projects[nextIndex];
}

export function getProjectIndexLabel(project: Project): string {
  return `${project.index} /`;
}
