import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="liquid-glass-elevated w-full rounded-3xl p-8 sm:p-12">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
          The page or software dossier you requested does not exist or may have
          moved. Explore our active catalog or return to the studio homepage.
        </p>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-ink-bright hover:border-border-strong"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
