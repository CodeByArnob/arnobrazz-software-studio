import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HelpCircle,
  Mail,
  RefreshCw,
  Scale,
  ShieldCheck,
} from "lucide-react";
import {
  ADDITIONAL_PRODUCTS,
  FLAGSHIP_PRODUCTS,
  PRODUCT_CATEGORIES,
} from "@/data/products";
import {
  STUDIO_CONTACT,
  STUDIO_PRINCIPLES,
  STUDIO_UPDATES,
} from "@/data/studio";
import { HeroShowcase } from "@/components/HeroShowcase";
import {
  EditorialReveal,
  SpotlightSurface,
} from "@/components/MotionPrimitives";
import { BandRevealRow } from "@/components/EditorialMotion";
import { ProductShowcaseCard } from "@/components/ProductShowcaseCard";
import { StatusBadge } from "@/components/StatusBadge";
import { assetUrl } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* =====================================================================
          SECTION 02: PRODUCT-FIRST HERO
          ===================================================================== */}
      <section className="border-b border-border py-10 sm:py-16">
        <div className="max-w-4xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Arnobrazz Software Studio · Useful software. Thoughtfully engineered.
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-ink-bright sm:text-6xl">
            Software that makes{" "}
            <span className="font-serif font-normal italic text-accent">
              everyday work
            </span>{" "}
            better.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-xl">
            Discover thoughtfully engineered desktop, mobile, and web
            applications built for real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-ink-bright transition-colors hover:border-border-strong"
            >
              <span>About Our Studio</span>
            </Link>
          </div>
        </div>

        {/* Flagship Software Showcase Front and Center (Starts with Mobile Apps) */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.24em] text-ink-muted">
              Flagship Software Spotlight
            </p>
            <p className="text-sm text-ink-secondary">
              Select a product tab to inspect live screenshots and availability
            </p>
          </div>
          <HeroShowcase />
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: FEATURED PRODUCTS (MOBILE APPS FIRST)
          ===================================================================== */}
      <section className="py-16 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
              Featured Products
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-bright sm:text-4xl">
              Built for real users across mobile, desktop, and TV
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-10">
          {FLAGSHIP_PRODUCTS.map((product, index) => (
            <EditorialReveal key={product.slug}>
              <ProductShowcaseCard product={product} index={index} />
            </EditorialReveal>
          ))}
        </div>

        {/* Additional Productivity & Open-Source Software */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
                Productivity Utilities
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
                Additional released software tools
              </h3>
            </div>
            <a
              href={STUDIO_CONTACT.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
            >
              <span>Browse Source Repositories</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_PRODUCTS.map((item) => (
              <SpotlightSurface
                key={item.name}
                className="liquid-glass flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                      {item.category}
                    </span>
                    <span className="font-mono text-[13px] text-ink-secondary">
                      {item.version}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-bold text-ink-bright">
                    {item.name}
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-[13px] text-ink-muted">{item.platforms}</p>
                  <div className="mt-3 flex items-center gap-4 text-sm font-semibold">
                    <a
                      href={item.releasesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:text-accent-hover"
                    >
                      <span>Download</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary hover:text-ink-bright"
                    >
                      Source ({item.license})
                    </a>
                  </div>
                </div>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: PRODUCT CATEGORIES
          ===================================================================== */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
              Product Categories
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-bright sm:text-4xl">
              Find the right software for your device
            </h2>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="border-t border-border">
          {PRODUCT_CATEGORIES.map((cat) => (
            <BandRevealRow
              key={cat.slug}
              label={cat.name}
              meta={cat.productNames.join(" · ")}
              revealNote={cat.description}
              href={`/products?category=${encodeURIComponent(cat.name)}`}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: WHY ARNOBRAZZ SOFTWARE
          ===================================================================== */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Why Arnobrazz Software
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-bright sm:text-4xl">
            Engineering standards behind every release
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Every product has its own architecture and platform scope, guided by
            clear technical and user-experience standards.
          </p>
        </div>

        <EditorialReveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STUDIO_PRINCIPLES.map((principle) => (
              <SpotlightSurface
                key={principle.title}
                className="liquid-glass rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <h3 className="font-display text-lg font-bold text-ink-bright">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                  {principle.description}
                </p>
              </SpotlightSurface>
            ))}
          </div>
        </EditorialReveal>
      </section>

      {/* =====================================================================
          SECTION 06: LATEST RELEASES
          ===================================================================== */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
              Latest Releases
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-bright sm:text-4xl">
              Verified updates and version history
            </h2>
          </div>
          <Link
            href="/updates"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
          >
            <span>All Release Notes</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {STUDIO_UPDATES.slice(0, 4).map((update) => (
            <div
              key={`${update.productName}-${update.version}`}
              className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-12 sm:items-center"
            >
              <time className="font-mono text-sm font-medium tabular-nums text-ink-secondary sm:col-span-2">
                {update.date}
              </time>

              <div className="flex flex-wrap items-center gap-2.5 sm:col-span-3">
                {update.productSlug ? (
                  <Link
                    href={`/products/${update.productSlug}`}
                    className="font-display text-lg font-bold text-ink-bright hover:text-accent"
                  >
                    {update.productName}
                  </Link>
                ) : (
                  <span className="font-display text-lg font-bold text-ink-bright">
                    {update.productName}
                  </span>
                )}
                <StatusBadge status={update.status} version={update.version} />
              </div>

              <p className="text-[15px] text-ink-secondary sm:col-span-5">
                {update.summary}
              </p>

              <div className="sm:col-span-2 sm:text-right">
                <a
                  href={update.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  <span>Release</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 07: STUDIO INTRODUCTION (FOUNDER AS SECONDARY BRAND ELEMENT)
          ===================================================================== */}
      <section className="border-t border-border py-16 sm:py-20">
        <EditorialReveal>
          <SpotlightSurface className="liquid-glass-elevated grid grid-cols-1 items-center gap-8 rounded-2xl p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
              About the Publisher
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
              Arnobrazz Software Studio
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Arnobrazz Software Studio is an independent software company
              dedicated to publishing practical desktop, mobile, and Smart TV
              applications for customers worldwide. We focus on long-term
              software quality, clear licensing, and respectful product design.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
              >
                <span>Read Studio Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-sm font-medium text-ink-secondary">
                {STUDIO_CONTACT.founderCredit}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:col-span-4 lg:justify-end">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-subtle sm:h-28 sm:w-28">
              <Image
                src={assetUrl("/images/arnob-portrait.jpg")}
                alt="Arnob, Founder of Arnobrazz Software Studio"
                fill
                sizes="112px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                {STUDIO_CONTACT.founderCredit}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-ink-bright">
                Arnob
              </p>
              <p className="text-sm text-ink-secondary">
                Product Engineer &amp; Founder
              </p>
            </div>
          </div>
          </SpotlightSurface>
        </EditorialReveal>
      </section>

      {/* =====================================================================
          SECTION 08: SUPPORT AND TRUST
          ===================================================================== */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Support &amp; Trust
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-bright sm:text-4xl">
            Documentation, policies, and customer support
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/products"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Product Documentation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              System requirements, quickstart guides, and technical details on
              every product page.
            </p>
          </Link>

          <Link
            href="/support#faq"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <HelpCircle className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Frequently Asked Questions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Answers on downloads, free software availability, offline privacy,
              and future paid editions.
            </p>
          </Link>

          <Link
            href="/support"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Contact Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Reach us directly at {STUDIO_CONTACT.email} for bug reports,
              licensing, or product questions.
            </p>
          </Link>

          <Link
            href="/privacy-policy"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Privacy Policy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Clear documentation of local storage, encryption, permissions, and
              zero-telemetry commitments.
            </p>
          </Link>

          <Link
            href="/terms"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Scale className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Terms of Use
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Open-source license scope, acceptable use, and honest product
              warranty disclaimers.
            </p>
          </Link>

          <Link
            href="/support#licensing-refunds"
            className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <RefreshCw className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-ink-bright group-hover:text-accent">
              Licensing &amp; Refund Policy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Transparent business models for free releases and upcoming paid
              commercial software editions.
            </p>
          </Link>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09: FINAL CONVERSION CALLOUT
          ===================================================================== */}
      <section className="liquid-glass-elevated mb-16 rounded-2xl p-8 sm:p-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
              Explore software built for real everyday work
            </h2>
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Browse all released mobile, desktop, and Smart TV tools, inspect
              real screenshots, and download verified releases directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-ink-bright hover:border-border-strong"
            >
              <span>Get Support</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
