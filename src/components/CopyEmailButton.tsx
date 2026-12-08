"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/studio";
import { useSoundEngine } from "@/components/SoundEngine";

export function CopyEmailButton({
  className = "",
  label = STUDIO_CONTACT.email,
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const { playClick } = useSoundEngine();

  const handleCopy = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${STUDIO_CONTACT.email}`}
      className={`liquid-glass-subtle inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-bright transition-colors hover:border-border-strong ${className}`}
    >
      {copied ? (
        <>
          <Check
            className="h-4 w-4 text-status-released"
            aria-hidden="true"
          />
          <span className="text-status-released">Copied Email</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
