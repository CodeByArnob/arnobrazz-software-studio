"use client";

import React from "react";
import Link from "next/link";
import { useSoundEngine } from "@/components/SoundEngine";

interface BandRevealRowProps {
  label: string;
  meta: string;
  revealNote: string;
  href?: string;
}

export function BandRevealRow({
  label,
  meta,
  revealNote,
  href,
}: BandRevealRowProps) {
  const { playHover, playClick } = useSoundEngine();

  const inner = (
    <div className="relative overflow-hidden border-b border-border py-5 sm:py-6">
      {/* Default State */}
      <div className="relative z-10 flex flex-col justify-between gap-2 px-2 sm:flex-row sm:items-baseline sm:px-4">
        <span className="font-display text-2xl font-bold uppercase tracking-tight text-ink transition-opacity duration-200 group-hover:opacity-0 sm:text-4xl">
          {label}
        </span>
        <span className="text-sm font-medium text-ink-secondary transition-opacity duration-200 group-hover:opacity-0">
          {meta}
        </span>
      </div>

      {/* Expanding Accent Band State */}
      <div
        aria-hidden="true"
        className="band-reveal-layer pointer-events-none absolute inset-0 z-20 flex flex-col justify-between gap-2 bg-accent px-2 py-5 text-accent-ink sm:flex-row sm:items-center sm:px-4 sm:py-6"
      >
        <span className="font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
          {label}
        </span>
        <span className="max-w-md text-sm font-semibold leading-snug sm:text-right">
          {revealNote}
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        data-cursor="contract"
        onMouseEnter={playHover}
        onClick={playClick}
        className="group block focus-visible:outline-none"
      >
        {inner}
      </Link>
    );
  }

  return (
    <div
      tabIndex={0}
      data-cursor="contract"
      onMouseEnter={playHover}
      onFocus={playHover}
      className="group focus-visible:outline-none"
    >
      {inner}
    </div>
  );
}
