import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import {
  POLICY_META,
  PRODUCT_PRIVACY_ENTRIES,
  WEBSITE_POLICY_PILLARS,
} from "@/data/policy";

export const metadata: Metadata = {
  title: "Privacy & Software Policy",
  description:
    "How Arnobrazz Software Studio handles privacy, local data storage, network permissions, and open-source licensing across our website and applications.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="border-b border-border pb-12">
        <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-accent">
          Studio Policy
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-ink-bright sm:text-5xl">
          Privacy &amp; Software Policy
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Arnobrazz Software Studio builds desktop, mobile, and Smart TV
          applications on a strict local-first foundation. Your files, voice
          recordings, project code, and device records belong to you.
        </p>
        <div className="mt-6 flex flex-wrap gap-6 text-sm text-ink-muted">
          <span>
            <strong className="font-semibold text-ink-bright">
              Effective Date:
            </strong>{" "}
            {POLICY_META.effectiveDate}
          </span>
          <span>
            <strong className="font-semibold text-ink-bright">
              Maintainer:
            </strong>{" "}
            {POLICY_META.maintainer}
          </span>
          <span>
            <strong className="font-semibold text-ink-bright">
              Contact:
            </strong>{" "}
            <a
              href={`mailto:${POLICY_META.contactEmail}`}
              className="text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              {POLICY_META.contactEmail}
            </a>
          </span>
        </div>
      </header>

      {/* Website & Core Commitments */}
      <section className="py-14">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
            Website &amp; Studio Privacy Standards
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
            What applies when you browse this website or install software
            published by Arnobrazz Software Studio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WEBSITE_POLICY_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="liquid-glass rounded-2xl p-6"
            >
              <ShieldCheck
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-lg font-bold text-ink-bright">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Product-by-Product Policy Breakdown */}
      <section className="border-t border-border py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-accent">
            Application Breakdown
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
            Data handling across every product
          </h2>
        </div>

        <div className="space-y-6">
          {PRODUCT_PRIVACY_ENTRIES.map((entry) => (
            <article
              key={entry.productName}
              className="liquid-glass-elevated rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  {entry.slug ? (
                    <Link
                      href={`/products/${entry.slug}`}
                      className="font-display text-2xl font-bold text-ink-bright transition-colors hover:text-accent"
                    >
                      {entry.productName}
                    </Link>
                  ) : (
                    <h3 className="font-display text-2xl font-bold text-ink-bright">
                      {entry.productName}
                    </h3>
                  )}
                  <span className="rounded-full border border-border bg-subtle/80 px-3 py-0.5 text-[13px] font-medium text-ink-secondary">
                    {entry.license}
                  </span>
                </div>
                <span className="text-sm font-medium text-accent">
                  {entry.architecture}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <dt className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Local Storage
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                    {entry.localStorage}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Network Behavior
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                    {entry.networkBehavior}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                    Your Control
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                    {entry.userControl}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Licensing, Permissions & Contact */}
      <section className="border-t border-border py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="liquid-glass rounded-2xl p-7 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-ink-bright">
              Open-Source Licensing &amp; Distribution
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              Products listed as MIT or Apache 2.0 open source are distributed
              free of charge without warranties, subject to the exact license
              file included in each repository. Optional third-party AI
              providers configured by you via Bring-Your-Own-Key (BYOK) are
              governed by the terms and privacy policy of your chosen provider.
            </p>
          </div>

          <div className="liquid-glass-elevated flex flex-col justify-between rounded-2xl p-7 lg:col-span-6">
            <div>
              <h2 className="font-display text-xl font-bold text-ink-bright">
                Privacy Questions or Security Reports
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                If you have questions about permissions, local storage behavior,
                or security disclosures for any Arnobrazz Software Studio
                application, reach us directly.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${POLICY_META.contactEmail}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
              >
                <span>Email {POLICY_META.contactEmail}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
              >
                <span>Contact Page</span>
              </Link>
              <a
                href="https://github.com/CodeByArnob"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
              >
                <span>GitHub Issues</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
