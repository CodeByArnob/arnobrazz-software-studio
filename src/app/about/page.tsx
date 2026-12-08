import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { STUDIO_CONTACT, STUDIO_PRINCIPLES } from "@/data/studio";
import { BandRevealRow } from "@/components/EditorialMotion";
import { assetUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Studio",
  description:
    "Learn about Arnobrazz Software Studio, our engineering standards, and how we build practical software products.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Studio Publisher Overview */}
      <header className="grid grid-cols-1 items-center gap-10 border-b border-border pb-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            About Arnobrazz Software Studio
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-ink-bright sm:text-5xl">
            Useful software. Thoughtfully engineered.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Arnobrazz Software Studio is an independent software company focused
            on building, publishing, and distributing practical desktop, mobile,
            and Smart TV applications for users worldwide. Every product is
            designed around real-world problems, reliable performance, and
            clear, honest licensing.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm hover:bg-accent-hover"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
            >
              <span>Support &amp; FAQ</span>
            </Link>
          </div>
        </div>

        {/* Secondary Founder Attribution Block */}
        <div className="lg:col-span-4">
          <div className="liquid-glass-elevated flex items-center gap-4 rounded-2xl p-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-subtle">
              <Image
                src={assetUrl("/images/arnob-portrait.jpg")}
                alt="Arnob, Founder of Arnobrazz Software Studio"
                fill
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                {STUDIO_CONTACT.founderCredit}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-ink-bright">
                Arnob
              </p>
              <p className="mt-0.5 text-sm text-ink-secondary">
                Product Engineer &amp; Studio Founder
              </p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="mt-2 inline-block text-sm font-semibold text-accent hover:text-accent-hover"
              >
                {STUDIO_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Engineering Principles */}
      <section className="py-14">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
          How we build software
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_PRINCIPLES.map((principle) => (
            <div
              key={principle.title}
              className="liquid-glass rounded-2xl p-6"
            >
              <h3 className="font-display text-lg font-bold text-ink-bright">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Lineup */}
      <section className="border-t border-border py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
              Published Product Lineup
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              We develop natively for each platform using Kotlin, Jetpack
              Compose, Flutter, Rust, Tauri, and Python so applications remain
              fast, responsive, and dependable.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
              >
                <span>{STUDIO_CONTACT.email}</span>
              </a>
              <a
                href={STUDIO_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-border">
              {FLAGSHIP_PRODUCTS.map((p) => (
                <BandRevealRow
                  key={p.slug}
                  label={p.name}
                  meta={p.platforms.join(", ")}
                  revealNote={p.tagline}
                  href={`/products/${p.slug}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
