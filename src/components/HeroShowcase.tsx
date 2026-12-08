"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Pause, Play } from "lucide-react";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { useSoundEngine } from "@/components/SoundEngine";
import { assetUrl } from "@/lib/site";

const SPOTLIGHT_SLUGS = [
  "ponjika",
  "thalcare-plus",
  "voxtype",
  "shipfast",
  "tvora",
  "framora",
];
const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroShowcase() {
  const spotlightProducts = SPOTLIGHT_SLUGS.map((slug) =>
    FLAGSHIP_PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const { playClick } = useSoundEngine();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % spotlightProducts.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, spotlightProducts.length]);

  const active = spotlightProducts[selectedIdx] ?? spotlightProducts[0];
  const primaryShot = active.screenshots[0];
  const secondaryShot = active.screenshots[1] ?? primaryShot;
  const isPortrait = primaryShot.orientation === "portrait";

  return (
    <div
      className="liquid-glass-elevated spotlight-surface overflow-hidden rounded-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      }}
    >
      {/* Product Switcher Tabs */}
      <div
        className="grid grid-cols-2 border-b border-border bg-subtle/50 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-6"
        role="tablist"
        aria-label="Featured software products"
      >
        {spotlightProducts.map((product, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={product.slug}
              id={`spotlight-tab-${product.slug}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="spotlight-tabpanel"
              onClick={() => {
                playClick();
                setSelectedIdx(idx);
              }}
              className={`relative px-3.5 py-3 text-left transition-colors ${
                isSelected
                  ? "bg-surface/85 text-ink-bright"
                  : "text-ink-secondary hover:bg-surface/45 hover:text-ink-bright"
              }`}
            >
              <span className="block truncate font-display text-sm font-bold">
                {product.name}
              </span>
              <span className="mt-0.5 block truncate text-[13px] text-ink-secondary">
                {product.primaryCategory}
              </span>
              {isSelected && (
                <motion.span
                  layoutId="hero-showcase-tab-indicator"
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Sculpted Studio Stage */}
      <div
        id="spotlight-tabpanel"
        role="tabpanel"
        aria-labelledby={`spotlight-tab-${active.slug}`}
        className="relative overflow-hidden bg-[#0e0e0d] p-4 sm:p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 45%, rgba(235, 89, 57, 0.14) 0%, rgba(183, 171, 152, 0.04) 55%, transparent 100%)",
          }}
        />

        <AnimatePresence mode="wait">
          {!isPortrait ? (
            <motion.div
              key={active.slug}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 1.01 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, scale: 0.99 }
              }
              transition={{ duration: 0.4, ease: EASE }}
              className="relative z-10 overflow-hidden rounded-xl border border-white/15 bg-[#121210] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#181816] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[13px] font-medium text-[#e6dfd3]">
                  {active.name} · {primaryShot.title}
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#f4efe6]">
                  {active.version}
                </span>
              </div>

              <Image
                src={assetUrl(primaryShot.src)}
                alt={primaryShot.alt}
                width={primaryShot.width}
                height={primaryShot.height}
                priority
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="block h-auto w-full"
              />
            </motion.div>
          ) : (
            <motion.div
              key={active.slug}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative z-10 grid grid-cols-1 items-center gap-8 rounded-xl border border-white/12 bg-[#121210]/90 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12"
            >
              {/* Dual-Phone Showcase */}
              <div className="relative flex items-center justify-center lg:col-span-6">
                <div className="relative flex items-center justify-center">
                  <motion.div
                    initial={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, x: 18, rotate: 4 }
                    }
                    animate={
                      prefersReduced
                        ? undefined
                        : { opacity: 0.85, x: 40, rotate: 4 }
                    }
                    transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                    className="hidden w-[160px] overflow-hidden rounded-[22px] border border-white/15 bg-black p-1 shadow-2xl sm:block"
                  >
                    <Image
                      src={assetUrl(secondaryShot.src)}
                      alt={secondaryShot.alt}
                      width={secondaryShot.width}
                      height={secondaryShot.height}
                      sizes="180px"
                      className="block h-auto w-full rounded-[17px]"
                    />
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReduced ? undefined : { opacity: 0, y: 14 }
                    }
                    animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative z-10 w-[190px] overflow-hidden rounded-[26px] border border-white/25 bg-black p-1.5 shadow-2xl sm:-ml-24 sm:w-[212px]"
                  >
                    <Image
                      src={assetUrl(primaryShot.src)}
                      alt={primaryShot.alt}
                      width={primaryShot.width}
                      height={primaryShot.height}
                      priority
                      sizes="230px"
                      className="block h-auto w-full rounded-[20px]"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Product Capabilities Panel */}
              <div className="text-[#eee8dc] lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <ProductIcon
                    name={active.name}
                    iconPath={active.iconPath}
                    primaryCategory={active.primaryCategory}
                    size={44}
                    priority
                  />
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                      {active.primaryCategory}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                      {active.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#dfd7c9]">
                  {active.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-[15px] text-[#f4efe6]">
                  {active.features.map((f) => (
                    <li key={f.title} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{f.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-white/20 bg-white/12 px-3.5 py-1 text-[13px] font-semibold text-white">
                    {active.purchase.priceLabel}
                  </span>
                  <span className="font-mono text-[13px] text-[#d6cebf]">
                    {active.platforms.join(" · ")}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!prefersReduced && (
          <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              key={`${active.slug}-${paused ? "paused" : "play"}`}
              initial={{ scaleX: 0 }}
              animate={paused ? { scaleX: 0 } : { scaleX: 1 }}
              transition={{ duration: 5.5, ease: "linear" }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-accent"
            />
          </div>
        )}
      </div>

      {/* Footer Strip */}
      <div className="flex flex-col justify-between gap-4 border-t border-border bg-surface/75 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <StatusBadge
            status={active.releaseStatus}
            version={active.version}
          />
          <p className="truncate text-sm font-medium text-ink-secondary">
            {active.tagline}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume preview cycle" : "Pause preview cycle"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/75 text-ink-muted transition-colors hover:border-border-strong hover:text-ink-bright"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}

          {active.downloadUrl && (
            <a
              href={active.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-subtle inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-ink-bright hover:border-border-strong"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download</span>
            </a>
          )}

          <Link
            href={`/products/${active.slug}`}
            onClick={playClick}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
          >
            <span>View Product</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
