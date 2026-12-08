"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, ExternalLink } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { ProductScreenshotGallery } from "@/components/ProductScreenshotGallery";
import { useSoundEngine } from "@/components/SoundEngine";

export function ProductShowcaseCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const { playClick } = useSoundEngine();
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <article
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      }}
      className="liquid-glass-elevated spotlight-surface overflow-hidden rounded-2xl transition-transform duration-300 ease-out hover:-translate-y-0.5"
    >
      {/* Top Dossier Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border bg-subtle/40 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-3.5">
          <ProductIcon
            name={product.name}
            iconPath={product.iconPath}
            primaryCategory={product.primaryCategory}
            size={44}
            priority={index < 2}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[13px] font-semibold text-accent">
                {displayIndex}
              </span>
              <span className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                {product.primaryCategory}
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink-bright">
                <Link
                  href={`/products/${product.slug}`}
                  onClick={playClick}
                  className="transition-colors hover:text-accent"
                >
                  {product.name}
                </Link>
              </h3>
              <StatusBadge
                status={product.releaseStatus}
                version={product.version}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {product.platforms.map((plat) => (
            <span
              key={plat}
              className="rounded-full border border-border bg-surface/75 px-3 py-1 text-[13px] font-medium text-ink-primary"
            >
              {plat}
            </span>
          ))}
        </div>
      </div>

      {/* Main Executive Split */}
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left Value Proposition & Commercial Details */}
        <div className="lg:col-span-5">
          <p className="text-lg font-semibold leading-snug text-ink-bright sm:text-xl">
            {product.tagline}
          </p>

          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            {product.summary}
          </p>

          {/* 3 Key Features */}
          <ul className="mt-6 space-y-3 border-y border-border py-5">
            {product.features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-2.5">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium leading-snug text-ink-bright">
                  {feature.title}
                </span>
              </li>
            ))}
          </ul>

          {/* Commercial Metadata */}
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                Pricing Model
              </dt>
              <dd className="mt-1 font-semibold text-ink-bright">
                {product.purchase.priceLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] font-semibold uppercase tracking-wider text-ink-secondary">
                License
              </dt>
              <dd className="mt-1 font-semibold text-ink-bright">
                {product.license}
              </dd>
            </div>
          </dl>

          {/* Honest Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/products/${product.slug}`}
              onClick={playClick}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
            >
              <span>View Product</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {product.downloadUrl ? (
              <a
                href={product.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ink-bright transition-colors hover:border-border-strong"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{product.downloadLabel ?? "Download Free"}</span>
              </a>
            ) : (
              <Link
                href="/support"
                onClick={playClick}
                className="liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ink-secondary hover:text-ink-bright"
              >
                <span>Coming Soon</span>
              </Link>
            )}

            {product.githubUrl && (
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink-secondary hover:text-ink-bright"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Right Sculpted Gallery */}
        <div className="lg:col-span-7">
          <ProductScreenshotGallery
            productName={product.name}
            screenshots={product.screenshots}
            compact
          />
        </div>
      </div>
    </article>
  );
}
