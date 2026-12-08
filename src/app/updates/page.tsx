import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_UPDATES } from "@/data/studio";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "Verified software releases, versions, and changelog notes across Arnobrazz Software Studio products.",
};

export default function UpdatesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-border pb-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Product Updates
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Verified Releases &amp; Changelogs
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Published version releases, platform improvements, and release links
          for our mobile, desktop, and Smart TV software products.
        </p>
      </header>

      <div className="divide-y divide-border">
        {STUDIO_UPDATES.map((update) => (
          <article
            key={`${update.productName}-${update.version}`}
            className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <time className="font-mono text-sm font-medium tabular-nums text-ink-secondary">
                {update.date}
              </time>
              <div className="mt-2 flex flex-wrap items-center gap-2.5">
                {update.productSlug ? (
                  <Link
                    href={`/products/${update.productSlug}`}
                    className="font-display text-xl font-bold text-ink-bright hover:text-accent"
                  >
                    {update.productName}
                  </Link>
                ) : (
                  <span className="font-display text-xl font-bold text-ink-bright">
                    {update.productName}
                  </span>
                )}
                <StatusBadge status={update.status} version={update.version} />
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-display text-xl font-bold text-ink-bright">
                {update.summary}
              </h2>
              <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink-secondary">
                {update.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-5">
                <a
                  href={update.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  <span>View Release on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {update.productSlug && (
                  <Link
                    href={`/products/${update.productSlug}`}
                    className="text-sm font-semibold text-ink-bright hover:text-accent"
                  >
                    View Product Page →
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
