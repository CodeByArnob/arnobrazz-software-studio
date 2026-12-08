import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_PRODUCTS } from "@/data/products";
import { STUDIO_CONTACT } from "@/data/studio";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore mobile, desktop, Android TV, and developer software built by Arnobrazz Software Studio.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Software Catalog
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Products built for real-world work
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          Explore our mobile, desktop, and Smart TV applications. Every product
          page includes real screenshots, supported platforms, pricing models,
          release status, and verified download or documentation links.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="py-12 text-base text-ink-muted">
            Loading product catalog...
          </div>
        }
      >
        <ProductCatalogClient />
      </Suspense>

      {/* Additional Released Software */}
      <section className="mt-16 border-t border-border pt-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
              Productivity Utilities
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
              Additional Released Applications
            </h2>
          </div>
          <a
            href={STUDIO_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-bright hover:text-accent"
          >
            <span>Browse All on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADDITIONAL_PRODUCTS.map((item) => (
            <div
              key={item.name}
              className="liquid-glass flex flex-col justify-between rounded-2xl p-6"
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
                <h3 className="mt-2 font-display text-xl font-bold text-ink-bright">
                  {item.name}
                </h3>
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
