export const STUDIO_CONTACT = {
  email: "arnobrazz.dev@gmail.com",
  githubUrl: "https://github.com/CodeByArnob",
  githubHandle: "CodeByArnob",
  studioName: "Arnobrazz Software Studio",
  founderCredit: "Created by Arnobrazz",
};

export interface StudioPrinciple {
  title: string;
  description: string;
}

export interface StudioUpdate {
  date: string;
  productName: string;
  productSlug?: string;
  version: string;
  status: "Released" | "Beta" | "In Development";
  summary: string;
  highlights: string[];
  linkUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    title: "Practical problem solving",
    description:
      "Each product addresses a specific daily workflow, from exact thalassemia medicine reminders and Bengali calendar dates to offline voice typing.",
  },
  {
    title: "Performance-conscious engineering",
    description:
      "Built with native toolkits including Kotlin, Jetpack Compose, Flutter, Rust, Tauri 2, and Python so apps stay fast on everyday consumer devices.",
  },
  {
    title: "Privacy-aware design",
    description:
      "Applications avoid unnecessary ad networks and telemetry SDKs, keeping sensitive user records, audio, and local files under user control.",
  },
  {
    title: "Offline-first where applicable",
    description:
      "Core features in Ponjika, ThalCare+, VoxType, TVORA, PDFly, and FRAMORA continue working without an active internet connection.",
  },
  {
    title: "Reliable user experiences",
    description:
      "Critical behaviors such as closed-app medication alarms, TV restore points, and encrypted storage recovery are engineered defensively.",
  },
  {
    title: "Transparent product information",
    description:
      "We clearly distinguish released builds from beta or in-development projects and publish exact system requirements, licenses, and release notes.",
  },
];

export const STUDIO_UPDATES: StudioUpdate[] = [
  {
    date: "2026-12-08",
    productName: "Ponjika",
    productSlug: "ponjika",
    version: "v1.0.1",
    status: "Released",
    summary:
      "Offline Bengali Calendar, Sanatan Panchang & Astronomical Ephemeris v1.0.1",
    highlights: [
      "Dual Bangladesh Revised Civil (Bangla Academy 2019) and Traditional Sanatan Solar calendars in Jetpack Compose.",
      "Pure-Kotlin VSOP87/ELP-2000 astronomical arc for Sunrise, Sunset, Tithi, Nakshatra, Muhurta, and 108-bead Japa Mala.",
    ],
    linkUrl: "https://github.com/CodeByArnob/Ponjika/releases",
  },
  {
    date: "2026-12-07",
    productName: "ThalCare+",
    productSlug: "thalcare-plus",
    version: "v1.0.0",
    status: "Released",
    summary:
      "AES-256-GCM encrypted offline thalassemia care companion v1.0.0",
    highlights: [
      "Pre-scheduled exact Android medication alarms with closed-app notification actions and reboot persistence.",
      "Added transfusion cycle ring, Hemoglobin/Ferritin trend charts, bilingual English/Bengali PDF reports, CareChat, and Emergency Medical ID.",
    ],
    linkUrl: "https://github.com/CodeByArnob/ThalCare-Plus/releases",
  },
  {
    date: "2026-12-07",
    productName: "SHIPFAST",
    productSlug: "shipfast",
    version: "v0.1.0",
    status: "Beta",
    summary: "Initial public beta of local-first desktop workspace",
    highlights: [
      "Shipped Tauri 2 + Rust + React 19 desktop workspace with bundled Monaco editor and PTY terminal.",
      "Added verification gates, native Git control, and Windows x64 installer.",
    ],
    linkUrl: "https://github.com/CodeByArnob/SHIPFAST/releases",
  },
  {
    date: "2026-11-27",
    productName: "TVORA",
    productSlug: "tvora",
    version: "v0.2.0",
    status: "Beta",
    summary: "Wireless ADB companion & 43-theme OLED Android TV launcher",
    highlights: [
      "5-tier package safety classification with automatic pre-change Restore Points.",
      "Includes the TVORA Home launcher module with 43 customizable themes and ambient clock mode.",
    ],
    linkUrl: "https://github.com/CodeByArnob/TVORA/releases",
  },
  {
    date: "2026-11-20",
    productName: "VoxType",
    productSlug: "voxtype",
    version: "v1.0.0",
    status: "Released",
    summary: "Offline Faster-Whisper push-to-talk voice typing v1.0.0",
    highlights: [
      "Physical Left-Ctrl push-to-talk hook with floating recording status pill.",
      "Built-in Whisper model manager, live microphone calibration, and custom voice replacement rules.",
    ],
    linkUrl: "https://github.com/CodeByArnob/VoxType/releases",
  },
  {
    date: "2026-11-11",
    productName: "ORQIVA UI/UX",
    productSlug: "orqiva-ui-ux",
    version: "v1.0.0",
    status: "Released",
    summary: "Adaptive UI/UX design token CLI and MCP server",
    highlights: [
      "Published zero-dependency CLI (npx orqiva-ui-ux) with WCAG 2.2 accessibility auditing.",
      "Added JSON-RPC 2.0 MCP server integration for code editors.",
    ],
    linkUrl: "https://github.com/CodeByArnob/orqiva-ui-ux/releases",
  },
];

export const SUPPORT_FAQS: FaqItem[] = [
  {
    question: "Are Arnobrazz Software Studio products free or paid?",
    answer:
      "All currently released desktop, mobile, and CLI applications listed on this site are distributed free of charge. Future commercial or paid editions will display transparent pricing and a verified checkout method before any purchase.",
  },
  {
    question: "How do I download Android APKs or Windows installers?",
    answer:
      "Each released product page includes a direct Download button pointing to verified GitHub Releases artifacts, along with system requirements and quickstart steps. Projects marked In Development (such as FRAMORA) do not yet have public downloads.",
  },
  {
    question: "Do your applications require an account or send usage telemetry?",
    answer:
      "No. None of our released applications require account sign-ups or include advertising or behavioral analytics SDKs. Optional network features (such as BYOK AI in SHIPFAST or model downloads in VoxType) only run when explicitly triggered by you.",
  },
  {
    question: "What is your refund policy when paid licenses are introduced?",
    answer:
      "No paid software licenses are currently sold through this website. When paid software editions or commercial licenses are introduced, clear refund terms and billing support will be published alongside the verified payment provider.",
  },
  {
    question: "How can I report a bug or request support?",
    answer:
      "Email arnobrazz.dev@gmail.com with the product name, version number, and your device or OS details, or open an issue directly on the product's GitHub repository.",
  },
];
