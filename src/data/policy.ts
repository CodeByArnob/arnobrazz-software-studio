export interface PolicyPillar {
  title: string;
  description: string;
}

export interface ProductPrivacyEntry {
  productName: string;
  slug?: string;
  license: string;
  architecture: string;
  localStorage: string;
  networkBehavior: string;
  userControl: string;
}

export const POLICY_META = {
  effectiveDate: "December 7, 2026",
  maintainer: "Arnobrazz Software Studio (Arnob / CodeByArnob)",
  contactEmail: "arnobrazz.dev@gmail.com",
};

export const WEBSITE_POLICY_PILLARS: PolicyPillar[] = [
  {
    title: "Zero Tracking & Advertising Cookies",
    description:
      "This studio website does not load third-party analytics trackers, ad networks, or behavioral profiling scripts.",
  },
  {
    title: "Local-Only Preferences",
    description:
      "Interactive audio states run in browser memory during your visit without transmitting usage telemetry to external servers.",
  },
  {
    title: "Transparent Contact Handling",
    description:
      "The studio inquiry form prepares your message locally and directs you to official GitHub channels rather than storing hidden form submissions.",
  },
  {
    title: "Openly Inspectable Software",
    description:
      "All published software repositories can be audited directly on GitHub under their MIT or Apache 2.0 open-source licenses.",
  },
];

export const PRODUCT_PRIVACY_ENTRIES: ProductPrivacyEntry[] = [
  {
    productName: "VoxType",
    slug: "voxtype",
    license: "MIT License",
    architecture: "100% offline local speech recognition (Faster-Whisper)",
    localStorage:
      "Downloaded Whisper model weights reside locally under %APPDATA%/VoxType/models/. Spoken audio uses a temporary in-memory float32 buffer discarded immediately after transcription.",
    networkBehavior:
      "Zero network calls during dictation. Internet is only used when you explicitly download a Whisper model from HuggingFace.",
    userControl:
      "Enable Zero-Retention Mode in settings to discard local clipboard recovery history immediately after text insertion, or delete models anytime.",
  },
  {
    productName: "SHIPFAST",
    slug: "shipfast",
    license: "MIT License",
    architecture: "Local-first desktop workspace (Tauri 2, Rust, SQLite)",
    localStorage:
      "Project indexes, task plans, workflows, and audit logs live strictly in a local SQLite database. API keys are encrypted in your OS Credential Manager (Windows Credential Manager, Keychain, or Secret Service).",
    networkBehavior:
      "Zero telemetry or crash analytics. Outbound requests occur solely when you send an AI prompt to your configured provider or run explicit Git / GitHub release actions.",
    userControl:
      "Built-in secret redaction scrubs matched keys before prompts or logs are sent. Remove local data or credentials anytime from your OS vault.",
  },
  {
    productName: "TVORA",
    slug: "tvora",
    license: "MIT License",
    architecture: "Local-only Android companion and Smart TV launcher",
    localStorage:
      "Saved TV profiles, pre-mutation Restore Points, preferences, and pairing credentials remain in Android private app storage and hardware-backed secure storage.",
    networkBehavior:
      "Communicates exclusively with your approved TVs over local Wi-Fi ADB and mDNS discovery (NEARBY_WIFI_DEVICES with neverForLocation). Zero cloud servers or analytics SDKs.",
    userControl:
      "RedactionEngine automatically scrubs IPs, serials, and pairing codes from exported diagnostics. Wipe all local state anytime via Settings.",
  },
  {
    productName: "FRAMORA",
    slug: "framora",
    license: "Apache License 2.0",
    architecture: "Offline-first Android video editor (Kotlin, Media3, OpenGL ES)",
    localStorage:
      "Timelines, .cube LUTs, thumbnails, and Room SQLite records remain on-device. Exports write via Android MediaStore without watermarks. Optional BYOK keys are encrypted via Android Keystore AES-256-GCM.",
    networkBehavior:
      "Core editing and FRAMORA AI Free Local work 100% offline. Optional Cloud or BYOK AI modes are disabled by default and require explicit consent dialogs before every request.",
    userControl:
      "No mandatory login or account creation. Deleting a project removes its database records and proxies; uninstalling clears all app-private data.",
  },
  {
    productName: "ORQIVA UI/UX",
    slug: "orqiva-ui-ux",
    license: "MIT License",
    architecture: "Local Node.js CLI & JSON-RPC MCP server",
    localStorage:
      "Writes generated design token files and Tailwind configuration directly inside your chosen local project directory.",
    networkBehavior:
      "Audits source files locally on your machine without uploading proprietary application code.",
    userControl:
      "Inspect all generated tokens and audit output directly in your repository.",
  },
  {
    productName: "Ponjika",
    slug: "ponjika",
    license: "Public Source (GitHub)",
    architecture: "100% offline Bengali Calendar & Panchang (Kotlin / Compose)",
    localStorage:
      "All reminders, personal day notes, Japa Mala counts, and settings stay locally in Room SQLite and Jetpack DataStore.",
    networkBehavior:
      "Zero ads, zero trackers, and zero accounts. Astronomical calculations run purely on-device; optional Open-Meteo weather cache is strictly user-controlled.",
    userControl:
      "Export or restore local JSON backups anytime via Android Storage Access Framework, or clear all local data.",
  },
  {
    productName: "ThalCare+",
    slug: "thalcare-plus",
    license: "Public Source (GitHub)",
    architecture:
      "Offline-first AES-256-GCM encrypted care companion (Flutter)",
    localStorage:
      "Medication logs, transfusion history, lab values, patient profiles, and recovery snapshots are encrypted at rest using AES-256-GCM with device keystore keys.",
    networkBehavior:
      "100% offline with zero cloud accounts, zero external APIs (including bilingual CareChat), and Android cloud backups disabled (allowBackup=false).",
    userControl:
      "Fail-closed storage recovery protects data integrity, and encrypted backups remain under direct user control. Personal organizer only, not a medical diagnosis tool.",
  },
  {
    productName: "Open-Source Utilities (PDFly, Nexora Share, HisabMate, QRYPT)",
    license: "MIT / Apache 2.0",
    architecture: "Offline-first mobile and local network utilities",
    localStorage:
      "PDF documents, personal finance records, and QR scan history are stored locally on your device. Nexora Share transfers files directly over local Wi-Fi without cloud storage.",
    networkBehavior:
      "Zero central accounts, zero cloud sync servers, and zero third-party ad tracking.",
    userControl:
      "Full source code and release artifacts are publicly auditable on github.com/CodeByArnob.",
  },
];
