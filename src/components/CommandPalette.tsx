"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Command,
  Copy,
  Mail,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { FLAGSHIP_PRODUCTS } from "@/data/products";
import { STUDIO_CONTACT } from "@/data/studio";
import { useTheme } from "@/components/ThemeProvider";
import { useSoundEngine } from "@/components/SoundEngine";

interface PaletteItem {
  id: string;
  group: "Products" | "Pages" | "Quick Actions";
  title: string;
  subtitle: string;
  href?: string;
  action?: () => void;
}

export function CommandPaletteTrigger() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound, playClick } = useSoundEngine();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playClick();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playClick]);

  const items = useMemo<PaletteItem[]>(() => {
    const productItems: PaletteItem[] = FLAGSHIP_PRODUCTS.map((p) => ({
      id: `product-${p.slug}`,
      group: "Products",
      title: p.name,
      subtitle: `${p.primaryCategory} · ${p.version} · ${p.purchase.priceLabel}`,
      href: `/products/${p.slug}`,
    }));

    const pageItems: PaletteItem[] = [
      {
        id: "page-home",
        group: "Pages",
        title: "Home",
        subtitle: "Studio overview and featured software",
        href: "/",
      },
      {
        id: "page-products",
        group: "Pages",
        title: "Products",
        subtitle: "Complete software catalog and downloads",
        href: "/products",
      },
      {
        id: "page-solutions",
        group: "Pages",
        title: "Solutions",
        subtitle: "Software organized by everyday customer needs",
        href: "/solutions",
      },
      {
        id: "page-updates",
        group: "Pages",
        title: "Updates",
        subtitle: "Verified software release notes",
        href: "/updates",
      },
      {
        id: "page-about",
        group: "Pages",
        title: "About Studio",
        subtitle: "About Arnobrazz Software Studio",
        href: "/about",
      },
      {
        id: "page-support",
        group: "Pages",
        title: "Support & FAQ",
        subtitle: "Documentation, FAQ, refund policy, and contact",
        href: "/support",
      },
      {
        id: "page-policy",
        group: "Pages",
        title: "Privacy Policy",
        subtitle: "Data handling across apps and website",
        href: "/privacy-policy",
      },
      {
        id: "page-terms",
        group: "Pages",
        title: "Terms of Use",
        subtitle: "Software licensing and usage terms",
        href: "/terms",
      },
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "action-theme",
        group: "Quick Actions",
        title: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`,
        subtitle: "Change studio visual appearance",
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "action-sound",
        group: "Quick Actions",
        title: soundEnabled ? "Mute Studio Sound" : "Enable Studio Sound",
        subtitle: "Toggle Web Audio feedback",
        action: () => {
          toggleSound();
          setOpen(false);
        },
      },
      {
        id: "action-copy-email",
        group: "Quick Actions",
        title: `Copy ${STUDIO_CONTACT.email}`,
        subtitle: "Copy support email to clipboard",
        action: async () => {
          playClick();
          try {
            await navigator.clipboard.writeText(STUDIO_CONTACT.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            // Clipboard unavailable
          }
        },
      },
      {
        id: "action-mailto",
        group: "Quick Actions",
        title: "Email Support",
        subtitle: `Open mail client to ${STUDIO_CONTACT.email}`,
        action: () => {
          playClick();
          window.location.href = `mailto:${STUDIO_CONTACT.email}`;
          setOpen(false);
        },
      },
    ];

    return [...productItems, ...pageItems, ...actionItems];
  }, [playClick, soundEnabled, theme, toggleSound, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const selectItem = (item: PaletteItem) => {
    playClick();
    if (item.href) {
      setOpen(false);
      setQuery("");
      router.push(item.href);
    } else if (item.action) {
      item.action();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playClick();
          setOpen(true);
        }}
        aria-label="Open quick jump search"
        className="liquid-glass-subtle hidden h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-ink-secondary transition-[color,border-color,box-shadow] hover:text-ink-bright sm:inline-flex xl:px-3"
      >
        <Command className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden font-mono text-[13px] xl:inline">K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation and search"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: -12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-elevated w-full max-w-xl overflow-hidden rounded-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
                <Search
                  className="h-4 w-4 shrink-0 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, pages, or actions..."
                  className="w-full bg-transparent text-[15px] text-ink-bright placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick jump"
                  className="rounded-lg p-1 text-ink-muted hover:bg-subtle hover:text-ink-bright"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-[360px] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-ink-muted">
                    No matching products or pages found.
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {filtered.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => selectItem(item)}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-subtle/70"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink-bright">
                              {item.title}
                            </p>
                            <p className="truncate text-[13px] text-ink-secondary">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="flex shrink-0 items-center gap-2 text-[13px] text-ink-secondary">
                            <span>{item.group}</span>
                            {item.id === "action-theme" ? (
                              theme === "dark" ? (
                                <Sun className="h-3.5 w-3.5 text-accent" />
                              ) : (
                                <Moon className="h-3.5 w-3.5 text-accent" />
                              )
                            ) : item.id === "action-sound" ? (
                              soundEnabled ? (
                                <Volume2 className="h-3.5 w-3.5 text-accent" />
                              ) : (
                                <VolumeX className="h-3.5 w-3.5" />
                              )
                            ) : item.id === "action-copy-email" ? (
                              <Copy className="h-3.5 w-3.5 text-accent" />
                            ) : item.id === "action-mailto" ? (
                              <Mail className="h-3.5 w-3.5 text-accent" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5" />
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-subtle/40 px-4 py-2.5 text-[13px] text-ink-secondary">
                <span>
                  {copied ? `Copied ${STUDIO_CONTACT.email}` : "Esc to close"}
                </span>
                <span>{STUDIO_CONTACT.email}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
