import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore software solutions from Arnobrazz Software Studio organized across mobile, desktop, Smart TV, developer tools, and everyday utilities.",
};

const SOLUTION_USE_CASES = [
  {
    audience: "Mobile Users & Families",
    title: "Offline-first Android apps for daily life and personal care",
    summary:
      "Manage Bengali civil and Sanatan calendar dates, track thalassemia chelation and transfusions privately, or edit mobile video without export watermarks.",
    products: [
      { name: "Ponjika", slug: "ponjika" },
      { name: "ThalCare+", slug: "thalcare-plus" },
      { name: "FRAMORA", slug: "framora" },
    ],
  },
  {
    audience: "Desktop Productivity & Writers",
    title: "Local voice dictation and distraction-free utilities",
    summary:
      "Dictate naturally into any desktop application with local Faster-Whisper processing, or share files directly across devices over Wi-Fi.",
    products: [{ name: "VoxType", slug: "voxtype" }],
  },
  {
    audience: "Smart TV Owners",
    title: "Cleaner, faster Android TV and Google TV devices",
    summary:
      "Inspect installed packages safely, create reversible restore points over wireless ADB, and customize your TV home screen without root access.",
    products: [{ name: "TVORA", slug: "tvora" }],
  },
  {
    audience: "Developers & Product Teams",
    title: "Local engineering workspaces and accessible design systems",
    summary:
      "Unite local code editing, native Git, and verification gates in SHIPFAST, or audit WCAG 2.2 accessibility tokens via ORQIVA UI/UX.",
    products: [
      { name: "SHIPFAST", slug: "shipfast" },
      { name: "ORQIVA UI/UX", slug: "orqiva-ui-ux" },
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-border pb-12">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Software Solutions
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-tight text-ink-bright sm:text-5xl">
          Practical tools organized by real needs
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Find the right Arnobrazz application based on your device, workflow,
          and daily requirements.
        </p>
      </header>

      {/* Solution Use Cases */}
      <section className="py-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SOLUTION_USE_CASES.map((item) => (
            <div
              key={item.title}
              className="liquid-glass-elevated flex flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                  {item.audience}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink-bright">
                  {item.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                {item.products.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-ink-bright hover:border-accent hover:text-accent"
                  >
                    <span>{p.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Directory */}
      <section className="border-t border-border py-14">
        <h2 className="font-display text-2xl font-bold text-ink-bright sm:text-3xl">
          Browse by Category
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${encodeURIComponent(cat.name)}`}
              className="liquid-glass group rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <h3 className="font-display text-lg font-bold text-ink-bright group-hover:text-accent">
                {cat.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {cat.description}
              </p>
              <p className="mt-4 text-[13px] font-medium text-ink-secondary">
                Includes: {cat.productNames.join(", ")}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
