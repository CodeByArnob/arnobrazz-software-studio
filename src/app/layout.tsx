import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Newsreader,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SoundProvider, SoundHud } from "@/components/SoundEngine";
import { SmoothExperience } from "@/components/SmoothExperience";
import { LiquidBackdrop } from "@/components/LiquidBackdrop";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Arnobrazz Software Studio | Useful Software, Thoughtfully Engineered",
    template: "%s | Arnobrazz Software Studio",
  },
  description:
    "Independent software company building practical desktop, mobile, and Smart TV applications designed around real problems and reliable user experiences.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Arnobrazz Software Studio",
    title:
      "Arnobrazz Software Studio | Useful Software, Thoughtfully Engineered",
    description:
      "Discover desktop, mobile, and Smart TV software products engineered for practical daily work and user privacy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnobrazz Software Studio",
    description:
      "Useful desktop, mobile, and Smart TV software products thoughtfully engineered by Arnobrazz.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var k="arnobrazz-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="dark";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative flex min-h-screen flex-col bg-transparent text-ink antialiased">
        <LiquidBackdrop />
        <ThemeProvider>
          <SoundProvider>
            <SmoothExperience />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" className="w-full flex-1">
              {children}
            </main>
            <SiteFooter />
            <SoundHud />
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
