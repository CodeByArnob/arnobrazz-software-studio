import Link from "next/link";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { STUDIO_CONTACT } from "@/data/studio";
import { ArnobrazzLogo } from "@/components/ArnobrazzLogo";

export function SiteFooter() {
  return (
    <footer className="liquid-glass-subtle mt-auto border-x-0 border-b-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
          {/* Publisher Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-ink-bright"
            >
              <ArnobrazzLogo size={32} />
              <span className="font-display text-base font-bold tracking-tight">
                Arnobrazz Software Studio
              </span>
            </Link>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-secondary">
              Independent software publisher creating practical desktop, mobile,
              and Smart TV applications designed around real problems and
              reliable performance.
            </p>
            <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-ink-secondary">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                {STUDIO_CONTACT.email}
              </a>
              <a
                href={STUDIO_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                GitHub ({STUDIO_CONTACT.githubHandle})
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
              Software Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {FLAGSHIP_PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex items-center justify-between text-ink-secondary transition-colors hover:text-ink-bright"
                  >
                    <span>{product.name}</span>
                    <span className="font-mono text-[13px] text-ink-muted">
                      {product.version}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
              Company &amp; Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink-secondary">
              <li>
                <Link href="/products" className="hover:text-ink-bright">
                  Explore Products
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-ink-bright">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/updates" className="hover:text-ink-bright">
                  Release Updates
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink-bright">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-ink-bright">
                  Support &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-ink-bright">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ink-bright">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-sm text-ink-secondary sm:flex-row sm:items-center">
          <p>© 2026 Arnobrazz Software Studio. {STUDIO_CONTACT.founderCredit}.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="underline decoration-border underline-offset-4 hover:text-ink-bright"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="underline decoration-border underline-offset-4 hover:text-ink-bright"
            >
              Terms of Use
            </Link>
            <Link
              href="/support"
              className="underline decoration-border underline-offset-4 hover:text-ink-bright"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
