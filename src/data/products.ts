import type { PurchaseConfig } from "@/lib/commerce";

export type ReleaseStatus =
  | "Released"
  | "Beta"
  | "In Development"
  | "Research"
  | "Archived";

export type ProductCategory =
  | "Mobile Applications"
  | "Desktop Applications"
  | "Android TV Applications"
  | "Developer Tools"
  | "Productivity Utilities"
  | "Open-Source Software";

export interface ProductScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  orientation: "landscape" | "portrait";
  width: number;
  height: number;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface Product {
  slug: string;
  name: string;
  iconPath?: string;
  tagline: string;
  primaryCategory: Exclude<ProductCategory, "Open-Source Software">;
  categories: ProductCategory[];
  intendedUsers: string;
  summary: string;
  description: string;
  problemsSolved: string[];
  platforms: string[];
  systemRequirements: string[];
  version: string;
  releaseStatus: ReleaseStatus;
  license: string;
  purchase: PurchaseConfig;
  githubUrl?: string;
  documentationUrl?: string;
  documentationSummary: string;
  quickstartSteps: string[];
  downloadUrl?: string;
  downloadLabel?: string;
  features: ProductFeature[];
  specs: ProductSpec[];
  screenshots: ProductScreenshot[];
  privacyNote: string;
  changelog: ProductChangelogEntry[];
}

export interface AdditionalProduct {
  name: string;
  category: ProductCategory;
  version: string;
  releaseStatus: ReleaseStatus;
  platforms: string;
  license: string;
  businessModel: string;
  description: string;
  githubUrl: string;
  releasesUrl: string;
}

export interface CategorySummary {
  name: ProductCategory;
  slug: string;
  description: string;
  productNames: string[];
}

export const FLAGSHIP_PRODUCTS: Product[] = [
  {
    slug: "ponjika",
    name: "Ponjika",
    iconPath: "/images/icons/ponjika.png",
    tagline:
      "Offline Bengali Calendar, Sanatan Hindu Panchang & Astronomical Ephemeris for Android.",
    primaryCategory: "Mobile Applications",
    categories: ["Mobile Applications", "Productivity Utilities"],
    intendedUsers:
      "Everyday Android users, families, and cultural observers seeking reliable Bangladesh civil and traditional Sanatan Bengali dates offline.",
    summary:
      "Synchronized dual Bengali calendars, real-time Sun and Moon trajectory arcs, Panchang timings, holidays, and a 108-bead Japa Mala running completely offline with zero ads.",
    description:
      "Ponjika separates the Official Bangladesh Revised Civil Calendar (Bangla Academy 2019) from the Traditional Sanatan Solar Sankranti Calendar in a clean Jetpack Compose interface. Using pure-Kotlin astronomical algorithms (VSOP87 and ELP-2000 analytical series), it computes Sunrise, Sunset, Tithi, Nakshatra, Ekadashi Parana windows, and personal reminders directly on your device.",
    problemsSolved: [
      "Eliminates confusion between Bangladesh revised civil dates and traditional Sanatan Sankranti dates.",
      "Replaces ad-heavy, internet-dependent calendar apps with a clean, offline-first utility.",
      "Provides accurate local Sunrise, Sunset, Rahu Kalam, and Ekadashi timings without requiring user accounts.",
    ],
    platforms: ["Android 7.0+ (Min SDK 24)"],
    systemRequirements: [
      "Android 7.0 (API 24) or newer",
      "No internet connection required for calendar or Panchang calculations",
      "Optional coarse location only when requesting local city coordinates or weather",
    ],
    version: "v1.0.1",
    releaseStatus: "Released",
    license: "Public Source (GitHub)",
    purchase: {
      businessModel: "Free Software",
      billingCycle: "Free",
      distributionMode: "free-download",
      priceLabel: "Free Software",
      pricingDetail:
        "Available free as a signed Android APK release on GitHub. Zero ads, zero subscriptions, and zero analytics trackers.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/Ponjika",
    documentationUrl: "https://github.com/CodeByArnob/Ponjika#readme",
    documentationSummary:
      "Download the signed release APK from GitHub Releases or review the astronomical ephemeris methodology and Android build setup in the README.",
    quickstartSteps: [
      "Download Ponjika-v1.0.1-release.apk from GitHub Releases on your Android device.",
      "Install the APK and optionally follow the 4-step interactive onboarding walkthrough.",
      "Select your preferred Bengali calendar convention, Ayanamsha, and city or timezone.",
    ],
    downloadUrl:
      "https://github.com/CodeByArnob/Ponjika/releases/download/v1.0.1/Ponjika-v1.0.1-release.apk",
    downloadLabel: "Download Android APK (v1.0.1)",
    features: [
      {
        title: "Dual Bengali calendars and bidirectional converter",
        description:
          "View synchronized Bangladesh Revised Civil and Traditional Sanatan Solar dates alongside Gregorian calendars, festival markers, and date-difference calculators.",
      },
      {
        title: "Pure-Kotlin astronomical Panchang engine",
        description:
          "Calculates Sunrise, Sunset, Moonrise, Tithi, Nakshatra, Abhijit Muhurta, Rahu Kalam, and Ekadashi Parana windows locally with selectable Ayanamsha.",
      },
      {
        title: "Festivals, eclipses, Japa Mala & home widget",
        description:
          "Includes Bangladesh holidays (2025 to 2027), eclipse visibility, a 108-bead haptic Japa Mala, offline WorkManager reminders, and a live Android home-screen widget.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v1.0.1 (Signed Release APK)" },
      { label: "Release Status", value: "Released" },
      {
        label: "Technology Stack",
        value: "Kotlin 2.x, Jetpack Compose, Material 3, Room SQLite",
      },
      {
        label: "Ephemeris Model",
        value: "VSOP87 Solar & ELP-2000/82 Lunar Analytical Series",
      },
      {
        label: "Data & Privacy",
        value: "100% On-Device; Zero Ads, Zero Trackers, Zero Accounts",
      },
    ],
    screenshots: [
      {
        src: "/images/products/ponjika/dashboard-dark.png",
        alt: "Ponjika dark mode dashboard with celestial arc and Tithi",
        title: "Dashboard (Dark Mode)",
        caption:
          "Live celestial Sun and Moon arc, Tithi, and seasonal backdrop.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/ponjika/dashboard-light.png",
        alt: "Ponjika light mode frosted sage dashboard",
        title: "Dashboard (Light Mode)",
        caption:
          "Frosted Sage high-contrast daily view with Ekadashi countdown.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/ponjika/bengali-calendar.png",
        alt: "Ponjika synchronized 7-column Bengali calendar screen",
        title: "Bengali Calendar",
        caption:
          "Synchronized 7-column grid with Purnima, Ekadashi, and holidays.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/ponjika/panchang-sheet.png",
        alt: "Ponjika daily Panchang detail sheet",
        title: "Panchang Detail Sheet",
        caption: "Muhurta, Rahu Kalam, Gulika, and personal day notes.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/ponjika/utilities-directory.png",
        alt: "Ponjika utilities and cultural tools directory",
        title: "Utilities Directory",
        caption:
          "Festivals, holidays, eclipses, tide estimator, and 108-bead Japa Mala.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    privacyNote:
      "Zero ads, zero trackers, and zero accounts. All calendar math, Panchang calculations, reminders, notes, and Japa counts run and stay locally on your device.",
    changelog: [
      {
        version: "v1.0.1",
        date: "2026-12-08",
        notes: [
          "Released signed production Android APK with dual Bengali calendar engines and 6-season Canvas themes.",
          "Included offline Room reminders, JSON backup/restore, and Android home-screen widget.",
        ],
      },
    ],
  },
  {
    slug: "thalcare-plus",
    name: "ThalCare+",
    iconPath: "/images/icons/thalcare-plus.png",
    tagline:
      "Offline-first, AES-256-GCM encrypted thalassemia care companion for Android.",
    primaryCategory: "Mobile Applications",
    categories: ["Mobile Applications", "Productivity Utilities"],
    intendedUsers:
      "Thalassemia patients, parents, and caregivers organizing daily chelation medication schedules, blood transfusion cycles, lab records, and emergency IDs.",
    summary:
      "Manages exact medication reminders (even when the app is closed), transfusion cycle tracking, Hemoglobin and Ferritin lab charts, bilingual English/Bengali PDF summaries, and offline Emergency Medical IDs.",
    description:
      "ThalCare+ helps patients and families coordinate complex thalassemia care without cloud servers or accounts. All sensitive clinical logs are encrypted at rest with AES-256-GCM using hardware-backed keys, exact Android alarms trigger reliable chelation reminders, and bilingual PDF reports summarize history cleanly for hematologist appointments. Supportive personal care organizer only; not a diagnostic or prescription tool.",
    problemsSolved: [
      "Prevents missed iron-chelation doses even when aggressive battery savers close background apps.",
      "Replaces scattered paper lab slips and transfusion dates with searchable local logs and trend charts.",
      "Protects sensitive family health history offline with AES-256-GCM encryption and disabled cloud backups.",
    ],
    platforms: ["Android (Flutter · arm64-v8a / armeabi-v7a)"],
    systemRequirements: [
      "Android smartphone or tablet (arm64-v8a or armeabi-v7a)",
      "Exact alarm permission recommended for reliable closed-app medicine reminders",
      "Works 100% offline with zero external accounts or servers",
    ],
    version: "v1.0.0",
    releaseStatus: "Released",
    license: "Public Source (GitHub)",
    purchase: {
      businessModel: "Free Software",
      billingCycle: "Free",
      distributionMode: "free-download",
      priceLabel: "Free Software",
      pricingDetail:
        "Available free as R8-optimized Android release APKs (arm64-v8a 11.56 MiB / armeabi-v7a 11.32 MiB) on GitHub.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/ThalCare-Plus",
    documentationUrl: "https://github.com/CodeByArnob/ThalCare-Plus#readme",
    documentationSummary:
      "Review alarm reliability guidance, AES-256-GCM storage recovery behavior, and APK verification instructions in the official repository documentation.",
    quickstartSteps: [
      "Download app-arm64-v8a-release.apk (for modern Android phones) from GitHub Releases.",
      "Set up your patient profile, blood group, and chelation schedule offline.",
      "Grant exact alarm and unrestricted battery optimization permissions when prompted for reliable reminders.",
    ],
    downloadUrl:
      "https://github.com/CodeByArnob/ThalCare-Plus/releases/download/v1.0.0/app-arm64-v8a-release.apk",
    downloadLabel: "Download APK (arm64-v8a)",
    features: [
      {
        title: "Closed-app exact chelation medicine alarms",
        description:
          "Pre-schedules a rolling 14-day window of exact Android RTC_WAKEUP / AlarmClock reminders with Taken, Skip, and Snooze actions that survive reboots.",
      },
      {
        title: "Transfusion tracker, Hb/Ferritin charts & bilingual PDFs",
        description:
          "Monitors transfusion intervals with a cycle ring, graphs Hemoglobin and Ferritin lab trends, and exports English and Bengali PDF clinical reports.",
      },
      {
        title: "AES-256-GCM encrypted storage & Emergency Medical ID",
        description:
          "Secures patient logs with hardware-backed keys, disables Android cloud backups, and includes an offline CareChat assistant plus instant Emergency Medical ID.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v1.0.0 (R8 Split APK 11.56 MiB)" },
      { label: "Release Status", value: "Released" },
      {
        label: "Technology Stack",
        value: "Flutter (Dart 3.10+), Kotlin Boot Receiver, fl_chart",
      },
      {
        label: "Encryption",
        value: "AES-256-GCM At Rest, Hardware Keystore, Fail-Closed Init",
      },
      {
        label: "Clinical Scope",
        value:
          "Personal care organizer only; consult a physician for medical decisions",
      },
    ],
    screenshots: [
      {
        src: "/images/products/thalcare-plus/home.png",
        alt: "ThalCare+ home dashboard with adherence ring and transfusion countdown",
        title: "Home Dashboard",
        caption: "Daily chelation adherence ring and next transfusion countdown.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/thalcare-plus/meds.png",
        alt: "ThalCare+ medicines and exact reminder scheduler",
        title: "Medicines & Reminders",
        caption:
          "Exact iron-chelation schedules with Taken, Skip, and Snooze actions.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/thalcare-plus/history.png",
        alt: "ThalCare+ blood transfusion history and cycle ring",
        title: "Transfusion History",
        caption:
          "Transfusion volume, pre/post Hemoglobin logs, and cycle progress.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/thalcare-plus/reports_hb_trend.png",
        alt: "ThalCare+ Hemoglobin trend chart and clinical report view",
        title: "Hemoglobin Trend & Reports",
        caption:
          "Interactive Hb/Ferritin lab trends and English/Bengali PDF exports.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/thalcare-plus/carechat.png",
        alt: "ThalCare+ offline bilingual CareChat assistant",
        title: "CareChat (EN / বাংলা)",
        caption:
          "Offline deterministic bilingual care assistant with zero external APIs.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/thalcare-plus/emergency.png",
        alt: "ThalCare+ Emergency Medical ID screen",
        title: "Emergency Medical ID",
        caption:
          "Offline blood group, diagnosis, hematologist, and hospital directory.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    privacyNote:
      "100% offline with AES-256-GCM encryption at rest, hardware-backed key storage, fail-closed startup recovery, and Android cloud backups disabled.",
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-12-07",
        notes: [
          "Released R8-optimized arm64-v8a and armeabi-v7a APKs with AES-256-GCM encryption and exact closed-app alarms.",
          "Added interactive Hemoglobin/Ferritin trend charts, bilingual PDF reports, CareChat, and Emergency Medical ID.",
        ],
      },
    ],
  },
  {
    slug: "voxtype",
    name: "VoxType",
    iconPath: "/images/icons/voxtype.png",
    tagline: "Offline push-to-talk voice typing for your desktop.",
    primaryCategory: "Desktop Applications",
    categories: [
      "Desktop Applications",
      "Productivity Utilities",
      "Open-Source Software",
    ],
    intendedUsers:
      "Writers, developers, and everyday computer users who want fast voice dictation without cloud subscriptions.",
    summary:
      "Hold Left Ctrl, speak naturally, and release to type directly into any focused desktop application, powered locally by Faster-Whisper with zero cloud dependency.",
    description:
      "VoxType brings fast, private speech-to-text across your desktop. Instead of streaming microphone audio to subscription cloud servers, VoxType runs Faster-Whisper locally on your machine and inserts cleaned text straight into your active editor, browser, email client, or document.",
    problemsSolved: [
      "Eliminates recurring cloud dictation fees and privacy concerns from sending voice audio to third-party servers.",
      "Prevents accidental hotkey triggers by distinguishing physical Left Ctrl from Right Ctrl.",
      "Works across any focused Windows application via native Unicode text injection.",
    ],
    platforms: ["Windows Desktop"],
    systemRequirements: [
      "Windows 10 / 11 (x64)",
      "Python 3.10 to 3.12 runtime (for source installs) or pre-built release package",
      "500 MB to 6.0 GB RAM depending on selected Whisper model (Tiny through Large-v3)",
    ],
    version: "v1.0.0",
    releaseStatus: "Released",
    license: "MIT Open Source",
    purchase: {
      businessModel: "Open-Source Software",
      billingCycle: "Open-Source",
      distributionMode: "free-download",
      priceLabel: "Free & Open Source",
      pricingDetail:
        "Distributed free under the MIT License with releases and source on GitHub. No accounts or API keys required.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/VoxType",
    documentationUrl: "https://codebyarnob.github.io/VoxType/",
    documentationSummary:
      "Visit the official VoxType site or GitHub README for shortcut setup, Faster-Whisper model sizing, and microphone calibration steps.",
    quickstartSteps: [
      "Download the v1.0.0 release from GitHub Releases (or install via pip from source).",
      "Choose your local Whisper model variant (Base loads automatically by default).",
      "Hold Left Ctrl in any text field, speak naturally, and release to insert text.",
    ],
    downloadUrl: "https://github.com/CodeByArnob/VoxType/releases",
    downloadLabel: "Download on GitHub Releases",
    features: [
      {
        title: "Works inside any focused desktop app",
        description:
          "Injects text directly at your active cursor in code editors, browsers, email clients, and messaging apps with a floating pill that never steals focus.",
      },
      {
        title: "100% offline Faster-Whisper recognition",
        description:
          "Audio capture, CTranslate2 inference, and text cleanup run locally on your computer. Audio buffers are discarded right after transcription.",
      },
      {
        title: "Model manager, VU calibration & custom shortcuts",
        description:
          "Download and switch Whisper models in-app, calibrate microphone gain with a live VU meter, and define custom phrase replacements.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v1.0.0" },
      { label: "Release Status", value: "Released" },
      { label: "Speech Engine", value: "Faster-Whisper (CTranslate2)" },
      { label: "Desktop Framework", value: "Python 3.10 to 3.12, PySide6 (Qt)" },
      { label: "License", value: "MIT License" },
    ],
    screenshots: [
      {
        src: "/images/products/voxtype/01-idle.png",
        alt: "VoxType main desktop window in ready state",
        title: "Main Workspace",
        caption: "Ready for push-to-talk dictation in any focused app.",
        orientation: "landscape",
        width: 960,
        height: 680,
      },
      {
        src: "/images/products/voxtype/02-recording.png",
        alt: "VoxType active recording waveform view",
        title: "Live Capture",
        caption: "Real-time waveform feedback while holding your shortcut.",
        orientation: "landscape",
        width: 960,
        height: 680,
      },
      {
        src: "/images/products/voxtype/04-transcribed.png",
        alt: "VoxType completed transcription view",
        title: "Transcription Output",
        caption: "Cleaned text ready and injected directly at your cursor.",
        orientation: "landscape",
        width: 960,
        height: 680,
      },
      {
        src: "/images/products/voxtype/05-models.png",
        alt: "VoxType local Whisper model manager",
        title: "Model Manager",
        caption: "Download and switch local Faster-Whisper models in-app.",
        orientation: "landscape",
        width: 960,
        height: 680,
      },
    ],
    privacyNote:
      "Zero network calls during dictation. Temporary audio frames are discarded immediately after transcription, with an optional Zero-Retention Mode.",
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-11-20",
        notes: [
          "Initial v1.0.0 release with Left Ctrl push-to-talk hook, Faster-Whisper model manager, and floating status indicator.",
        ],
      },
    ],
  },
  {
    slug: "shipfast",
    name: "SHIPFAST",
    iconPath: "/images/icons/shipfast.png",
    tagline:
      "Local-first desktop workspace for planning, building, and verifying software.",
    primaryCategory: "Desktop Applications",
    categories: [
      "Desktop Applications",
      "Developer Tools",
      "Open-Source Software",
    ],
    intendedUsers:
      "Software developers and engineering teams who want local repository ownership, OS credential security, and verification-backed workflows.",
    summary:
      "Unites project planning, offline Monaco editing, persistent terminals, Bring-Your-Own-Key AI assistants, native Git control, and verification gates in one Tauri 2 desktop app.",
    description:
      "SHIPFAST eliminates scattered tabs and cloud-only sandboxes by running directly against your local Git repositories. State persists locally in SQLite, provider keys stay encrypted inside your OS Credential Manager, and verification checks capture real build, lint, and test outcomes.",
    problemsSolved: [
      "Avoids locking source repositories or API keys inside remote browser sandboxes.",
      "Combines specs, code editing, PTY terminals, visual Git, and release checksums in one local tool.",
      "Catches failing builds and accidental secret exposure before releases ship.",
    ],
    platforms: ["Windows Desktop (x64)"],
    systemRequirements: [
      "Windows 10 / 11 (x64)",
      "Git installed locally for repository operations",
      "Optional API key (OpenAI, Anthropic, Gemini) or local Ollama instance for AI features",
    ],
    version: "v0.1.0",
    releaseStatus: "Beta",
    license: "MIT Open Source",
    purchase: {
      businessModel: "Open-Source Software",
      billingCycle: "Open-Source",
      distributionMode: "free-download",
      priceLabel: "Free & Open Source",
      pricingDetail:
        "Available free under the MIT License. Bring your own AI keys or local Ollama server with zero platform markup.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/SHIPFAST",
    documentationUrl: "https://codebyarnob.github.io/SHIPFAST/",
    documentationSummary:
      "Read the architecture guide, security boundaries, and Windows setup steps on the official SHIPFAST documentation site.",
    quickstartSteps: [
      "Download SHIPFAST-windows-x64-setup.exe from GitHub Releases.",
      "Open any local Git repository or scaffold a starter project template.",
      "Optionally add your AI provider key (stored securely in Windows Credential Manager).",
    ],
    downloadUrl:
      "https://github.com/CodeByArnob/SHIPFAST/releases/latest/download/SHIPFAST-windows-x64-setup.exe",
    downloadLabel: "Download Windows Installer (.exe)",
    features: [
      {
        title: "Code, terminal, and native Git in one workspace",
        description:
          "Includes a bundled offline Monaco editor, persistent PTY terminals, and visual Git diffing, staging, branching, and release tagging.",
      },
      {
        title: "Evidence-backed verification and static security scan",
        description:
          "Runs real typecheck, lint, test, and build commands while scanning source files for exposed credentials or unsafe code patterns.",
      },
      {
        title: "OS keyring security and dual appearance themes",
        description:
          "Stores API secrets in native OS Credential Manager and supports Midnight and Daylight themes with high-contrast and reduced-motion modes.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v0.1.0 (Beta)" },
      { label: "Release Status", value: "Beta" },
      {
        label: "Architecture",
        value: "Tauri 2, Rust Core, React 19, TypeScript",
      },
      {
        label: "Storage",
        value: "Local SQLite + OS Credential Manager (keyring)",
      },
      { label: "License", value: "MIT License" },
    ],
    screenshots: [
      {
        src: "/images/products/shipfast/01-dashboard.png",
        alt: "SHIPFAST desktop dashboard in dark theme",
        title: "Project Dashboard",
        caption: "Overview of repository status and verification gates.",
        orientation: "landscape",
        width: 1424,
        height: 891,
      },
      {
        src: "/images/products/shipfast/07-daylight-theme.png",
        alt: "SHIPFAST desktop dashboard in daylight light theme",
        title: "Daylight Theme",
        caption: "Balanced light mode workspace with crisp contrast.",
        orientation: "landscape",
        width: 1424,
        height: 891,
      },
      {
        src: "/images/products/shipfast/02-workspace.png",
        alt: "SHIPFAST IDE workspace with file explorer, editor, and terminal",
        title: "Workspace IDE",
        caption: "Multi-tab Monaco editor and persistent PTY terminal.",
        orientation: "landscape",
        width: 1424,
        height: 891,
      },
      {
        src: "/images/products/shipfast/06-workflows.png",
        alt: "SHIPFAST visual workflow DAG builder",
        title: "Visual Workflows",
        caption:
          "Drag-and-drop automation pipeline with human approval gates.",
        orientation: "landscape",
        width: 1424,
        height: 891,
      },
      {
        src: "/images/products/shipfast/04-verification.png",
        alt: "SHIPFAST verification and quality gate report",
        title: "Verification Center",
        caption: "Captured build, lint, test, and security evidence.",
        orientation: "landscape",
        width: 1424,
        height: 891,
      },
    ],
    privacyNote:
      "Zero telemetry or crash analytics. Workspace state stays in local SQLite, and API keys stay encrypted in your OS keyring.",
    changelog: [
      {
        version: "v0.1.0",
        date: "2026-12-07",
        notes: [
          "Initial public beta release with Windows x64 installer, Monaco IDE, PTY terminal, native Git control, and DAG workflows.",
        ],
      },
    ],
  },
  {
    slug: "tvora",
    name: "TVORA",
    tagline:
      "Safe Android TV & Google TV companion, optimizer, and 43-theme launcher.",
    primaryCategory: "Android TV Applications",
    categories: [
      "Android TV Applications",
      "Mobile Applications",
      "Open-Source Software",
    ],
    intendedUsers:
      "Android TV and Google TV owners who want a cleaner, faster TV experience without root access or risky commands.",
    summary:
      "Inspect, safely debloat, optimize, and customize Android TV and Google TV devices from your phone over Wi-Fi ADB, complete with a 43-theme OLED TV launcher.",
    description:
      "Smart TVs often ship cluttered with preinstalled background packages and noisy home screens. TVORA gives owners safe, reversible control over their television using 5-tier package risk classification, automatic Restore Points before any change, and an optional lightweight TV Home launcher.",
    problemsSolved: [
      "Removes Android TV bloatware safely without requiring USB cables, desktop PCs, or root access.",
      "Protects critical system, Wi-Fi, and HDMI components from accidental removal.",
      "Replaces cluttered stock TV launchers with a clean 43-theme OLED interface.",
    ],
    platforms: ["Android 10+ (Companion)", "Android TV / Google TV 8.0+"],
    systemRequirements: [
      "Android 10 (API 29) or newer on your phone for the companion app",
      "Android TV / Google TV 8.0 (API 26) or newer with ADB debugging enabled on local Wi-Fi",
      "Both devices connected to the same local network",
    ],
    version: "v0.2.0",
    releaseStatus: "Beta",
    license: "MIT Open Source",
    purchase: {
      businessModel: "Open-Source Software",
      billingCycle: "Open-Source",
      distributionMode: "free-download",
      priceLabel: "Free & Open Source",
      pricingDetail:
        "Released under the MIT License on GitHub with automated release builds and SHA-256 verification.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/TVORA",
    documentationUrl: "https://github.com/CodeByArnob/TVORA#readme",
    documentationSummary:
      "See SUPPORTED_TVS.md and ARCHITECTURE.md in the TVORA repository for TV compatibility notes and wireless ADB pairing instructions.",
    quickstartSteps: [
      "Enable Developer Options and Network/Wireless Debugging on your Android TV or Google TV.",
      "Install TVORA on your Android phone from GitHub Releases and pair over local Wi-Fi.",
      "Run the 10-stage inspection scan before applying any reversible cleanup or launcher theme.",
    ],
    downloadUrl: "https://github.com/CodeByArnob/TVORA/releases",
    downloadLabel: "View Releases on GitHub",
    features: [
      {
        title: "Safe, reversible app cleanup without root",
        description:
          "Classifies installed packages across 5 safety tiers, protects critical Wi-Fi, HDMI, and recovery handlers, and creates Restore Points before every change.",
      },
      {
        title: "Pure-Kotlin wireless ADB connection",
        description:
          "Pairs directly with your TV over local Wi-Fi using Android hardware-backed key storage without needing a desktop computer.",
      },
      {
        title: "43-theme OLED TV Home Launcher",
        description:
          "Includes a lightweight TV launcher with time-of-day sky gradients, burn-in-safe ambient clock mode, and non-destructive app organization.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v0.2.0 (Beta)" },
      { label: "Release Status", value: "Beta" },
      {
        label: "Architecture",
        value: "Kotlin, Jetpack Compose, 9 Gradle Modules",
      },
      {
        label: "Compatibility",
        value: "14 Reference Profiles + 518 Community Profiles",
      },
      { label: "License", value: "MIT License" },
    ],
    screenshots: [
      {
        src: "/images/products/tvora/tv-home-obsidian.png",
        alt: "TVORA Home Android TV launcher Obsidian Cinema theme",
        title: "TVORA Home Launcher",
        caption: "Obsidian Cinema interface running at 1080p on Android TV.",
        orientation: "landscape",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/products/tvora/tv-ambient-clock.png",
        alt: "TVORA ambient clock screensaver on TV",
        title: "Ambient Clock",
        caption: "Burn-in-safe television screensaver mode.",
        orientation: "landscape",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/products/tvora/phone-dashboard.png",
        alt: "TVORA Android companion phone dashboard",
        title: "Mobile Companion",
        caption: "Device health, wireless pairing, and quick actions.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/tvora/phone-scan-results.png",
        alt: "TVORA scan results and safety tier classification",
        title: "Safety Classification",
        caption: "Transparent 5-tier package risk breakdown before changes.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/tvora/phone-launcher-studio.png",
        alt: "TVORA Launcher Studio theme picker on phone",
        title: "Launcher Studio",
        caption: "Preview and deploy 43 TV themes directly from your phone.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    privacyNote:
      "Zero telemetry, zero crash-reporting SDKs, zero ads, and automatic redaction of local IPs and serials in exported diagnostics.",
    changelog: [
      {
        version: "v0.2.0",
        date: "2026-11-27",
        notes: [
          "Added 5-tier package risk classification, Restore Points, and 43-theme TVORA Home launcher.",
        ],
      },
    ],
  },
  {
    slug: "framora",
    name: "FRAMORA",
    iconPath: "/images/icons/framora.png",
    tagline:
      "Offline-first Android video editing studio with zero watermarks.",
    primaryCategory: "Mobile Applications",
    categories: ["Mobile Applications", "Open-Source Software"],
    intendedUsers:
      "Mobile creators and video editors who want multi-track timeline control without subscriptions or export watermarks.",
    summary:
      "A native Android video editor featuring multi-track timelines, 10-point color grading, 3D LUTs, keyframe animation, and clean 1080p/4K MP4 exports running 100% offline.",
    description:
      "FRAMORA removes the common frustrations of mobile video editors: forced logins, export watermarks, and cloud upload gates. All core editing, OpenGL ES color grading, audio mixing, and Media3 MP4 rendering stay locally on your Android device.",
    problemsSolved: [
      "Removes export watermarks and forced account logins from mobile video editing.",
      "Keeps raw video footage and renders offline on-device rather than uploading to external clouds.",
      "Unifies live ExoPlayer preview shaders with Media3 Transformer export rendering.",
    ],
    platforms: ["Android 8.0 to 15 (SDK 26 to 35)"],
    systemRequirements: [
      "Android 8.0 (API 26) through Android 15 (API 35)",
      "Hardware video encoder support checked automatically for 720p, 1080p, or 4K MP4 export",
    ],
    version: "v1.0.0",
    releaseStatus: "In Development",
    license: "Apache 2.0 Open Source",
    purchase: {
      businessModel: "Coming Soon",
      billingCycle: "Free",
      distributionMode: "coming-soon",
      priceLabel: "Free Core Studio (Coming Soon)",
      pricingDetail:
        "Core multi-track editing and watermark-free exports are designed to be free under Apache 2.0. Public APK distribution is currently being prepared.",
      checkoutEnabled: false,
    },
    documentationSummary:
      "Public APK builds are currently in preparation. Contact support to inquire about upcoming testing builds.",
    quickstartSteps: [
      "Public APK packaging is currently in final release preparation.",
      "Contact arnobrazz.dev@gmail.com to request notification when public builds open.",
    ],
    features: [
      {
        title: "Multi-track editing without watermarks",
        description:
          "Edit across Video, Overlay, Text, Subtitle, and Audio tracks with trimming, speed ramping (0.25x to 8.0x), reverse playback, and undo/redo history.",
      },
      {
        title: "Shared OpenGL ES color and LUT pipeline",
        description:
          "Apply 10-point color adjustments, 1D/3D .cube LUTs, chroma key, and geometric masks with matching preview and MP4 export frames.",
      },
      {
        title: "Optional consent-gated Hybrid AI",
        description:
          "Includes free on-device scene-cut and beat detection offline, plus optional Bring-Your-Own-Key integration encrypted in Android Keystore.",
      },
    ],
    specs: [
      { label: "Build Version", value: "v1.0.0 (Packaging in Progress)" },
      { label: "Release Status", value: "In Development" },
      {
        label: "Technology Stack",
        value: "Kotlin, Jetpack Compose, Media3, OpenGL ES, Room",
      },
      {
        label: "Export Output",
        value: "Watermark-free MP4 (720p, 1080p, or device-supported 4K)",
      },
      { label: "License", value: "Apache License 2.0" },
    ],
    screenshots: [
      {
        src: "/images/products/framora/04-timeline.png",
        alt: "FRAMORA multi-track timeline screen",
        title: "Multi-Track Timeline",
        caption: "Video, overlay, text, subtitle, and audio layers.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/framora/06-export.png",
        alt: "FRAMORA export studio screen",
        title: "Export Studio",
        caption: "Watermark-free 720p, 1080p, and 4K MP4 rendering.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/framora/02-dashboard.png",
        alt: "FRAMORA projects hub dashboard",
        title: "Projects Hub",
        caption: "Fast local SQLite project organization and resume.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
      {
        src: "/images/products/framora/05-ai-providers.png",
        alt: "FRAMORA hybrid AI and privacy settings",
        title: "Hybrid AI & Privacy",
        caption: "Offline-first defaults with explicit BYOK consent.",
        orientation: "portrait",
        width: 1080,
        height: 2400,
      },
    ],
    privacyNote:
      "All project files, thumbnails, and renders remain strictly on-device with no forced account creation.",
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-12-03",
        notes: [
          "Completed core multi-module Jetpack Compose editor and Media3/OpenGL ES export pipeline; preparing public distribution.",
        ],
      },
    ],
  },
  {
    slug: "orqiva-ui-ux",
    name: "ORQIVA UI/UX",
    tagline:
      "Adaptive UI/UX design system CLI and accessibility auditing toolkit.",
    primaryCategory: "Developer Tools",
    categories: ["Developer Tools", "Open-Source Software"],
    intendedUsers:
      "Frontend engineers and product teams building accessible, domain-specific web and mobile interfaces.",
    summary:
      "Equips engineering workflows and AI coding editors with structured design tokens, WCAG 2.2 contrast auditing, and an MCP server via a zero-dependency CLI.",
    description:
      "ORQIVA UI/UX helps software teams avoid generic interfaces by generating project-specific design tokens and running automated accessibility and contrast checks directly from the command line or editor.",
    problemsSolved: [
      "Replaces generic template palettes with domain-specific design tokens.",
      "Automates WCAG 2.2 luminance contrast and ARIA checks directly in local development.",
      "Exposes design rules to compatible coding editors via standard JSON-RPC MCP tools.",
    ],
    platforms: ["Node.js CLI (npx)", "MCP Server (macOS, Windows, Linux)"],
    systemRequirements: [
      "Node.js 18+ with npx",
      "Works across React, Next.js, Tailwind CSS, Flutter, and Compose projects",
    ],
    version: "v1.0.0",
    releaseStatus: "Released",
    license: "MIT Open Source",
    purchase: {
      businessModel: "Open-Source Software",
      billingCycle: "Open-Source",
      distributionMode: "package-registry",
      priceLabel: "Free & Open Source",
      pricingDetail:
        "Available free via npm (npx orqiva-ui-ux) and GitHub with zero subscription fees.",
      checkoutEnabled: false,
    },
    githubUrl: "https://github.com/CodeByArnob/orqiva-ui-ux",
    documentationUrl: "https://codebyarnob.github.io/orqiva-ui-ux/",
    documentationSummary:
      "Run `npx orqiva-ui-ux init` to configure design tokens or `npx orqiva-ui-ux audit` to check accessibility compliance.",
    quickstartSteps: [
      "Run `npx orqiva-ui-ux init` inside any frontend workspace.",
      "Run `npx orqiva-ui-ux audit` to inspect contrast and ARIA structure.",
      "Optionally connect `npx orqiva-ui-ux mcp` to your editor.",
    ],
    downloadUrl: "https://github.com/CodeByArnob/orqiva-ui-ux/releases",
    downloadLabel: "View Package & Releases",
    features: [
      {
        title: "One-command token and preset setup",
        description:
          "Run npx orqiva-ui-ux init to detect your frontend stack and generate structured CSS variables and Tailwind presets.",
      },
      {
        title: "Automated WCAG 2.2 accessibility auditing",
        description:
          "Scan source code with npx orqiva-ui-ux audit to catch contrast ratios, missing ARIA labels, and undersized touch targets early.",
      },
      {
        title: "Built-in MCP server for coding editors",
        description:
          "Connects directly to compatible editors via JSON-RPC stdio (npx orqiva-ui-ux mcp) for real-time component and token inspection.",
      },
    ],
    specs: [
      { label: "Current Version", value: "v1.0.0" },
      { label: "Release Status", value: "Released" },
      { label: "Distribution", value: "npm (orqiva-ui-ux) and GitHub" },
      { label: "Protocols", value: "CLI + JSON-RPC 2.0 MCP Server" },
      { label: "Standards", value: "WCAG 2.2 AA/AAA Luminance Auditing" },
    ],
    screenshots: [
      {
        src: "/images/products/orqiva/02-dashboard.png",
        alt: "ORQIVA SaaS dashboard design reference output",
        title: "Reference Architecture",
        caption: "Structured multi-panel interface layout with clear metrics.",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/products/orqiva/01-banking.png",
        alt: "ORQIVA mobile banking interface reference",
        title: "High-Trust Finance Direction",
        caption: "Clean visual hierarchy and tabular numeric clarity.",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/products/orqiva/04-healthcare.png",
        alt: "ORQIVA healthcare interface reference",
        title: "Clinical Legibility Direction",
        caption:
          "Accessible contrast and calm spacing for sensitive workflows.",
        orientation: "landscape",
        width: 1440,
        height: 900,
      },
    ],
    privacyNote:
      "Runs locally against your project workspace without uploading proprietary source code.",
    changelog: [
      {
        version: "v1.0.0",
        date: "2026-11-11",
        notes: [
          "Published zero-dependency CLI (`npx orqiva-ui-ux`) with WCAG 2.2 audit and JSON-RPC MCP server.",
        ],
      },
    ],
  },
];

export const ADDITIONAL_PRODUCTS: AdditionalProduct[] = [
  {
    name: "PDFly",
    category: "Productivity Utilities",
    version: "v1.0.0",
    releaseStatus: "Released",
    platforms: "Android (Kotlin / Jetpack Compose)",
    license: "MIT License",
    businessModel: "Open-Source Software",
    description:
      "Privacy-focused offline Android PDF toolkit to read, merge, split, compress, scan, convert, and annotate PDF documents directly on your device.",
    githubUrl: "https://github.com/CodeByArnob/PDFly",
    releasesUrl: "https://github.com/CodeByArnob/PDFly/releases",
  },
  {
    name: "Nexora Share",
    category: "Productivity Utilities",
    version: "v1.2.1",
    releaseStatus: "Released",
    platforms: "Android, Windows, Linux (Flutter)",
    license: "Apache 2.0",
    businessModel: "Open-Source Software",
    description:
      "Privacy-first peer-to-peer local network file sharing. Transfer files directly between devices without cloud storage, accounts, or tracking.",
    githubUrl: "https://github.com/CodeByArnob/Nexora-share",
    releasesUrl: "https://github.com/CodeByArnob/Nexora-share/releases",
  },
  {
    name: "HisabMate",
    category: "Productivity Utilities",
    version: "v1.0.6",
    releaseStatus: "Released",
    platforms: "Android (Kotlin)",
    license: "MIT License",
    businessModel: "Open-Source Software",
    description:
      "Offline-first personal finance and expense management app with multi-currency accounts, budgeting, savings goals, and bill reminders.",
    githubUrl: "https://github.com/CodeByArnob/HisabMate",
    releasesUrl: "https://github.com/CodeByArnob/HisabMate/releases",
  },
  {
    name: "QRYPT",
    category: "Productivity Utilities",
    version: "v1.1.0",
    releaseStatus: "Released",
    platforms: "Android (Kotlin)",
    license: "MIT License",
    businessModel: "Open-Source Software",
    description:
      "Offline-first QR and barcode scanner supporting real-time scanning, batch processing, image scanning, and local scan history.",
    githubUrl: "https://github.com/CodeByArnob/QRYPT",
    releasesUrl: "https://github.com/CodeByArnob/QRYPT/releases",
  },
];

export const PRODUCT_CATEGORIES: CategorySummary[] = [
  {
    name: "Mobile Applications",
    slug: "mobile-applications",
    description:
      "Native Android and Flutter apps built for everyday reliability, offline privacy, and accessible design.",
    productNames: ["Ponjika", "ThalCare+", "FRAMORA", "TVORA"],
  },
  {
    name: "Desktop Applications",
    slug: "desktop-applications",
    description:
      "Local-first Windows desktop tools running natively on your hardware without cloud bottlenecks.",
    productNames: ["VoxType", "SHIPFAST", "Nexora Share"],
  },
  {
    name: "Android TV Applications",
    slug: "android-tv-applications",
    description:
      "Safe Smart TV inspection, wireless cleanup, and lightweight OLED home-screen customization.",
    productNames: ["TVORA"],
  },
  {
    name: "Developer Tools",
    slug: "developer-tools",
    description:
      "Workspaces, CLI utilities, and accessibility auditing tools designed for software teams.",
    productNames: ["SHIPFAST", "ORQIVA UI/UX"],
  },
  {
    name: "Productivity Utilities",
    slug: "productivity-utilities",
    description:
      "Focused tools for voice typing, PDF workflows, local file sharing, finance tracking, and scanning.",
    productNames: [
      "Ponjika",
      "ThalCare+",
      "VoxType",
      "PDFly",
      "Nexora Share",
      "HisabMate",
      "QRYPT",
    ],
  },
  {
    name: "Open-Source Software",
    slug: "open-source-software",
    description:
      "Transparent, auditable source repositories published under MIT and Apache 2.0 licenses.",
    productNames: [
      "VoxType",
      "SHIPFAST",
      "TVORA",
      "FRAMORA",
      "ORQIVA UI/UX",
      "PDFly",
      "Nexora Share",
      "HisabMate",
      "QRYPT",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return FLAGSHIP_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return FLAGSHIP_PRODUCTS.slice(0, 3);
  return FLAGSHIP_PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);
}
