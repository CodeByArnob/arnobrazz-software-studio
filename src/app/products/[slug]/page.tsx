import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import {
  FLAGSHIP_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { STUDIO_CONTACT } from "@/data/studio";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { ProductScreenshotGallery } from "@/components/ProductScreenshotGallery";

export async function generateStaticParams() {
  return FLAGSHIP_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} | ${product.primaryCategory}`,
    description: product.summary,
  };
}

async function ProductDetailContent({
  params,
}: {
  params: PageProps<"/products/[slug]">["params"];
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-ink-bright"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Products</span>
        </Link>
        <StatusBadge status={product.releaseStatus} version={product.version} />
      </div>

      {/* 1. Product Identity, Value Prop & 2. Large Real Screenshots + 3. Primary CTA */}
      <header className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <ProductIcon
              name={product.name}
              iconPath={product.iconPath}
              primaryCategory={product.primaryCategory}
              size={56}
              priority
            />
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-accent">
                {product.primaryCategory}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
                {product.name}
              </h1>
            </div>
          </div>

          <p className="mt-5 text-xl font-medium leading-snug text-ink-bright">
            {product.tagline}
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {product.description}
          </p>

          {/* Intended Users & Platforms */}
          <div className="mt-6 space-y-3 border-y border-border py-5 text-[15px] leading-relaxed">
            <div>
              <span className="font-semibold text-ink-bright">
                Intended users:{" "}
              </span>
              <span className="text-ink-secondary">
                {product.intendedUsers}
              </span>
            </div>
            <div>
              <span className="font-semibold text-ink-bright">
                Supported platforms:{" "}
              </span>
              <span className="text-ink-secondary">
                {product.platforms.join(" · ")}
              </span>
            </div>
          </div>

          {/* Honest Download / Distribution / Coming Soon Conversion Card */}
          <div className="liquid-glass-elevated mt-6 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                {product.purchase.businessModel}
              </p>
              <span className="font-mono text-[13px] text-ink-secondary">
                {product.license}
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink-bright">
              {product.purchase.priceLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {product.purchase.pricingDetail}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {product.downloadUrl ? (
                <a
                  href={product.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{product.downloadLabel ?? "Download Free"}</span>
                </a>
              ) : (
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
                >
                  <span>Request Testing Updates</span>
                </Link>
              )}

              {product.githubUrl && (
                <a
                  href={product.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
                >
                  <span>View Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {product.documentationUrl && (
                <a
                  href={product.documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Documentation</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 6. Real Interface Gallery */}
        <div className="lg:col-span-7">
          <ProductScreenshotGallery
            productName={product.name}
            screenshots={product.screenshots}
          />
        </div>
      </header>

      {/* 4. Problems Solved & 5. Key Features */}
      <section className="mt-16 grid grid-cols-1 gap-10 border-t border-border pt-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Problems Solved
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
            Why {product.name} exists
          </h2>
          <ul className="mt-6 space-y-4">
            {product.problemsSolved.map((problem) => (
              <li
                key={problem}
                className="liquid-glass flex items-start gap-3 rounded-2xl p-4 text-[15px] leading-relaxed text-ink-secondary"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span>{problem}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Key Features
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-bright sm:text-3xl">
            Core capabilities
          </h2>
          <div className="mt-6 space-y-4">
            {product.features.map((feature) => (
              <div
                key={feature.title}
                className="liquid-glass rounded-2xl p-6"
              >
                <div className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-ink-bright">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Platform Compatibility & 8. Technical Specifications */}
      <section className="mt-16 grid grid-cols-1 gap-10 border-t border-border pt-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-ink-bright">
            Technical Specifications
          </h2>
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-1 gap-1 py-4 text-[15px] sm:grid-cols-12 sm:gap-4"
              >
                <dt className="font-medium text-ink-muted sm:col-span-4">
                  {spec.label}
                </dt>
                <dd className="font-medium text-ink-bright sm:col-span-8">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="liquid-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-ink-bright">
              System Requirements
            </h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink-secondary">
              {product.systemRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="liquid-glass-elevated rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-ink-bright">
              <ShieldCheck
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-bold">
                Privacy &amp; Data Handling
              </h2>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              {product.privacyNote}
            </p>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4">
              <Link
                href="/privacy-policy"
                className="text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm font-semibold text-ink-bright hover:text-accent"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Documentation & Support + 11. Changelog */}
      <section className="mt-16 grid grid-cols-1 gap-10 border-t border-border pt-14 lg:grid-cols-12">
        <div className="liquid-glass rounded-2xl p-7 lg:col-span-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Documentation &amp; Support
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-bright">
            Getting Started with {product.name}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            {product.documentationSummary}
          </p>
          <ol className="mt-5 space-y-2.5 text-sm text-ink-bright">
            {product.quickstartSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-subtle font-mono text-[13px] font-bold text-accent">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed text-ink-secondary">
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <span>Contact Support ({STUDIO_CONTACT.email})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="liquid-glass rounded-2xl p-7 lg:col-span-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
            Release Changelog
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-bright">
            Version History
          </h2>
          <div className="mt-5 space-y-5">
            {product.changelog.map((entry) => (
              <div
                key={entry.version}
                className="border-l-2 border-accent pl-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-ink-bright">
                    {entry.version}
                  </span>
                  <span className="font-mono text-[13px] text-ink-secondary">
                    {entry.date}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink-secondary">
                  {entry.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-border pt-5">
            <Link
              href="/updates"
              className="text-sm font-semibold text-ink-bright hover:text-accent"
            >
              View All Studio Releases →
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Related Products */}
      <section className="mt-16 border-t border-border pt-14">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-ink-bright">
            Related Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-semibold text-accent hover:text-accent-hover"
          >
            All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="liquid-glass group flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <ProductIcon
                    name={item.name}
                    iconPath={item.iconPath}
                    primaryCategory={item.primaryCategory}
                    size={40}
                  />
                  <StatusBadge
                    status={item.releaseStatus}
                    version={item.version}
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink-bright group-hover:text-accent">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.tagline}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                <span>View Product</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: PageProps<"/products/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 text-base text-ink-muted sm:px-6 lg:px-8">
          Loading product details...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
