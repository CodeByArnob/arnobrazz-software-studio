import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { STUDIO_CONTACT, SUPPORT_FAQS } from "@/data/studio";
import { StudioInquiryForm } from "@/components/StudioInquiryForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Support & FAQ",
  description:
    "Product documentation links, frequently asked questions, licensing information, and direct customer support for Arnobrazz Software Studio.",
};

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="border-b border-border pb-12">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Customer Support
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Documentation, FAQ &amp; Support
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Find installation steps, product documentation, licensing answers, or
          reach our support team directly at {STUDIO_CONTACT.email}.
        </p>
      </header>

      {/* Contact + Inquiry Form */}
      <section className="grid grid-cols-1 gap-12 border-b border-border py-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-ink-bright">
            Direct Support Channels
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            Need help installing an application, reporting a bug, or asking
            about upcoming releases? Email us directly or open a repository
            issue.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Support Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.email}</span>
                </a>
                <CopyEmailButton label="Copy Address" />
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Public Issue Trackers
              </p>
              <a
                href={STUDIO_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
              >
                <span>github.com/{STUDIO_CONTACT.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <StudioInquiryForm />
        </div>
      </section>

      {/* Documentation Directory */}
      <section className="border-b border-border py-14">
        <h2 className="font-display text-2xl font-bold text-ink-bright">
          Product Documentation Links
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FLAGSHIP_PRODUCTS.map((p) => (
            <div
              key={p.slug}
              className="liquid-glass flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-ink-bright">
                    {p.name}
                  </h3>
                  <span className="font-mono text-[13px] text-ink-secondary">
                    {p.version}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {p.documentationSummary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-3 text-sm font-semibold">
                <Link
                  href={`/products/${p.slug}`}
                  className="text-accent hover:text-accent-hover"
                >
                  Product Guide
                </Link>
                {p.documentationUrl && (
                  <a
                    href={p.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-bright"
                  >
                    <span>Docs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-border py-14">
        <h2 className="font-display text-2xl font-bold text-ink-bright">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {SUPPORT_FAQS.map((item) => (
            <div key={item.question} className="py-6">
              <h3 className="font-display text-lg font-bold text-ink-bright">
                {item.question}
              </h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink-secondary">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Licensing, Refunds & Legal */}
      <section id="licensing-refunds" className="py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="liquid-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-ink-bright">
              Licensing &amp; Distribution
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Currently released software products are distributed free or under
              MIT and Apache 2.0 open-source licenses. Each product page states
              its exact license and release status.
            </p>
          </div>
          <div className="liquid-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-ink-bright">
              Refund Policy
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              No paid software transactions are processed on this site today.
              When paid software editions launch through a verified payment
              provider, explicit refund terms will be published prior to sale.
            </p>
          </div>
          <div className="liquid-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-ink-bright">
              Privacy &amp; Terms
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Review our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-accent underline underline-offset-4"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="font-semibold text-accent underline underline-offset-4"
              >
                Terms of Use
              </Link>{" "}
              for complete legal and data-handling disclosures.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
