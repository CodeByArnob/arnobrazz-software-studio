# Arnobrazz Software Studio

Official software publishing storefront and product hub for **Arnobrazz Software Studio** ("Useful software. Thoughtfully engineered."), built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

## Featured Software Products

| Product | Category | Platforms | Status | Source / Release |
| --- | --- | --- | --- | --- |
| **Ponjika** | Mobile Applications | Android 8.0+ (Kotlin, Jetpack Compose) | Released (`v1.0.1`) | [CodeByArnob/Ponjika](https://github.com/CodeByArnob/Ponjika) |
| **ThalCare+** | Mobile Applications | Android, iOS (Flutter) | Released (`v1.0.0`) | [CodeByArnob/ThalCare-Plus](https://github.com/CodeByArnob/ThalCare-Plus) |
| **VoxType** | Desktop Applications | Windows, Linux (Faster-Whisper) | Released (`v1.0.0`) | [CodeByArnob/VoxType](https://github.com/CodeByArnob/VoxType) |
| **SHIPFAST** | Desktop Applications | Windows, macOS, Linux (Tauri 2, Rust) | Released (`v0.2.0`) | [CodeByArnob/SHIPFAST](https://github.com/CodeByArnob/SHIPFAST) |
| **TVORA** | Android TV Applications | Android TV, Android Companion | Released (`v1.0.0`) | [CodeByArnob/TVORA](https://github.com/CodeByArnob/TVORA) |
| **FRAMORA** | Mobile Applications | Android (Kotlin, Jetpack Compose) | In Development (`v1.0.0-alpha`) | Early Testing / Alpha |
| **ORQIVA UI/UX** | Developer Tools | npm, Agent Skills CLI | Released (`v1.0.0`) | [CodeByArnob/orqiva-ui-ux](https://github.com/CodeByArnob/orqiva-ui-ux) |

## Application Screenshots

| Ponjika (Android) | ThalCare+ (Mobile) |
| :---: | :---: |
| ![Ponjika Dashboard](public/images/products/ponjika/dashboard-dark.png) | ![ThalCare+ Dashboard](public/images/products/thalcare-plus/home.png) |

| VoxType (Desktop) | SHIPFAST (Desktop) |
| :---: | :---: |
| ![VoxType Workspace](public/images/products/voxtype/01-idle.png) | ![SHIPFAST Workspace](public/images/products/shipfast/01-dashboard.png) |

| TVORA (Android TV) | FRAMORA (Mobile) |
| :---: | :---: |
| ![TVORA Obsidian Home](public/images/products/tvora/tv-home-obsidian.png) | ![FRAMORA Studio Dashboard](public/images/products/framora/02-dashboard.png) |

## Architecture & Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Cache Components, Turbopack)
- **Language & UI:** React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`, Lucide Icons, Framer Motion
- **Design System:** Light & Dark optical glass surfaces (`src/styles/tokens.css`, `src/app/globals.css`), pointer-reactive spotlight transitions, synthesized Web Audio feedback (`SoundEngine`), and global quick-jump palette (`Cmd/Ctrl + K`).
- **SEO & Discovery:** Static route prerendering (`sitemap.ts`, `robots.ts`, `manifest.ts`, Open Graph metadata, configured via `NEXT_PUBLIC_SITE_URL` defaulting to `https://arnobrazz.vercel.app`).

## Local Development

Prerequisites: Node.js `>= 20` and npm.

```bash
# Install dependencies
npm install

# Run local development server (http://localhost:3000)
npm run dev

# Run ESLint check
npm run lint

# Create production build and verify static generation
npm run build

# Serve the production build locally
npm run start
```

No secret API keys or backend database environment variables are required to build or run the site. Optional canonical URL override:

```bash
NEXT_PUBLIC_SITE_URL=https://arnobrazz.vercel.app
```

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml`, which automatically builds a static export (`GITHUB_PAGES=true`) with `/arnobrazz-software-studio` base-path asset prefixing and deploys `./out` on every push to `main`:

- **GitHub Pages URL:** `https://codebyarnob.github.io/arnobrazz-software-studio/`

## Deploying to Vercel

1. Push this repository (`main` branch) to `https://github.com/CodeByArnob/arnobrazz-software-studio`.
2. In Vercel, import `CodeByArnob/arnobrazz-software-studio` using the **Next.js** framework preset.
3. Set the Project Name to `arnobrazz` (which maps to `https://arnobrazz.vercel.app` if available) and keep the Production Branch set to `main`.
4. Leave build & output settings at Next.js defaults (`npm run build`). Automatic deployments run on every push to `main`.

## Contact & Policies

- **Support & Inquiries:** `arnobrazz.dev@gmail.com`
- **GitHub:** [github.com/CodeByArnob](https://github.com/CodeByArnob)
- **Licensing:** Individual open-source products listed on this site carry their respective repository licenses (such as MIT or Apache 2.0). This website source repository is maintained by Arnobrazz Software Studio; copyright notices apply unless a separate license file is added by the owner.
