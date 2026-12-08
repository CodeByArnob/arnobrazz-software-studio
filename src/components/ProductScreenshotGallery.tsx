"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductScreenshot } from "@/data/products";
import { useSoundEngine } from "@/components/SoundEngine";
import { assetUrl } from "@/lib/site";

interface ProductScreenshotGalleryProps {
  productName: string;
  screenshots: ProductScreenshot[];
  compact?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProductScreenshotGallery({
  productName,
  screenshots,
  compact = false,
}: ProductScreenshotGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();
  const { playClick } = useSoundEngine();

  const current = screenshots[activeIdx] ?? screenshots[0];
  if (!current) return null;

  const isPortrait = current.orientation === "portrait";
  const nextIdx = (activeIdx + 1) % screenshots.length;
  const nextShot = screenshots[nextIdx];

  const selectIndex = (idx: number) => {
    playClick();
    setDirection(idx >= activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };

  const step = (delta: number) => {
    playClick();
    setDirection(delta);
    setActiveIdx(
      (prev) => (prev + delta + screenshots.length) % screenshots.length
    );
  };

  return (
    <div
      className="liquid-glass-elevated @container overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      tabIndex={0}
      aria-label={`${productName} screenshot gallery, use left and right arrow keys to switch screens`}
      onKeyDown={(e) => {
        if (screenshots.length <= 1) return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
      }}
    >
      {/* Sculpted Studio Backdrop Stage */}
      <div className="relative overflow-hidden bg-[#0b0b0a]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 40%, rgba(235, 89, 57, 0.11) 0%, transparent 75%)",
          }}
        />

        <AnimatePresence mode="wait" initial={false}>
          {!isPortrait ? (
            /* Landscape: Sculpted Studio Window Frame */
            <motion.div
              key={current.src}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.35, ease: EASE }}
              className="relative z-10 p-3 sm:p-4"
            >
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#121210] shadow-2xl">
                {/* Window Bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#181816] px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                  <span className="truncate px-2 font-mono text-xs font-medium text-[#eae3d7] sm:text-[13px]">
                    {productName} · {current.title}
                  </span>
                  <span className="font-mono text-xs font-medium text-[#cfc6b8] sm:text-[13px]">
                    {String(activeIdx + 1).padStart(2, "0")}/
                    {String(screenshots.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Edge-to-Edge Genuine App Capture */}
                <Image
                  src={assetUrl(current.src)}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  priority={activeIdx === 0}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="block h-auto w-full"
                />
              </div>
            </motion.div>
          ) : (
            /* Portrait Mobile: Choreographed Multi-Device & Chapter Stage */
            <motion.div
              key={current.src}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.35, ease: EASE }}
              className={`relative z-10 grid grid-cols-1 items-center gap-6 px-5 ${
                compact ? "py-6 sm:px-7" : "py-8 sm:px-9 sm:py-10"
              } @2xl:grid-cols-12`}
            >
              {/* Foreground + Peeking Adjacent Phone Frame */}
              <div className="flex items-center justify-center overflow-hidden @2xl:col-span-6">
                <div className="relative flex items-center justify-center px-2">
                  {screenshots.length > 1 &&
                    nextShot?.orientation === "portrait" && (
                      <button
                        type="button"
                        onClick={() => selectIndex(nextIdx)}
                        aria-label={`Preview next screen: ${nextShot.title}`}
                        className={`hidden overflow-hidden rounded-[20px] border border-white/15 bg-black p-1 opacity-75 shadow-xl transition-all duration-300 hover:opacity-100 sm:block ${
                          compact ? "w-[122px]" : "w-[138px]"
                        } translate-x-3 rotate-[4deg]`}
                      >
                        <Image
                          src={assetUrl(nextShot.src)}
                          alt={nextShot.alt}
                          width={nextShot.width}
                          height={nextShot.height}
                          sizes="180px"
                          className="block h-auto w-full rounded-[16px]"
                        />
                      </button>
                    )}

                  <div
                    className={`relative z-10 overflow-hidden rounded-[24px] border border-white/25 bg-black p-1.5 shadow-2xl ${
                      compact
                        ? "w-[172px] sm:-ml-12 sm:w-[180px]"
                        : "w-[188px] sm:-ml-14 sm:w-[202px]"
                    }`}
                  >
                    <Image
                      src={assetUrl(current.src)}
                      alt={current.alt}
                      width={current.width}
                      height={current.height}
                      priority={activeIdx === 0}
                      sizes="240px"
                      className="block h-auto w-full rounded-[19px]"
                    />
                  </div>
                </div>
              </div>

              {/* Interactive Mobile Screen Chapters inside Stage */}
              <div className="text-[#eee8dc] @2xl:col-span-6">
                <p className="font-mono text-[13px] font-medium uppercase tracking-wider text-[#dbd3c5]">
                  {productName} · Screen {String(activeIdx + 1).padStart(2, "0")}{" "}
                  / {String(screenshots.length).padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-xl font-bold leading-snug text-white">
                  {current.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#e0d8c9]">
                  {current.caption}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-white/15 pt-4">
                  {screenshots.map((shot, idx) => {
                    const isCurrent = idx === activeIdx;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => selectIndex(idx)}
                        className={`relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          isCurrent
                            ? "bg-white/15 font-semibold text-white"
                            : "text-[#d2cabd] hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCurrent ? "bg-accent" : "bg-white/35"
                            }`}
                          />
                          <span className="truncate">{shot.title}</span>
                        </span>
                        <span className="font-mono text-[13px] text-[#cfc6b8]">
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Left/Right Quick Controls on Landscape Multi-Shot Galleries */}
        {screenshots.length > 1 && !isPortrait && (
          <div className="pointer-events-none absolute inset-x-5 top-1/2 z-20 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous screenshot"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-lg backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next screenshot"
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-lg backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Caption & Screen Switcher Footer */}
      <div className="border-t border-border bg-surface/65 px-4 py-3.5 backdrop-blur-md sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-ink-secondary">
            <span className="font-semibold text-ink-bright">
              {current.title}:
            </span>{" "}
            {current.caption}
          </p>

          {screenshots.length > 1 && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {isPortrait && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous screenshot"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface/75 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-bright"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next screenshot"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface/75 text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-bright"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label={`${productName} screenshots`}
              >
                {screenshots.map((shot, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                      onClick={() => selectIndex(idx)}
                      className={`relative rounded-lg px-3 py-1 text-[13px] font-semibold transition-colors ${
                        isSelected
                          ? "text-accent-ink"
                          : "bg-subtle/80 text-ink-secondary hover:text-ink-bright"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={`gallery-pill-${productName}`}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="absolute inset-0 rounded-lg bg-accent"
                        />
                      )}
                      <span className="relative z-10">{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
