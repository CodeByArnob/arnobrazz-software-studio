"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { ArnobrazzLogo } from "@/components/ArnobrazzLogo";
import { CommandPaletteTrigger } from "@/components/CommandPalette";
import { useTheme } from "@/components/ThemeProvider";
import { useSoundEngine } from "@/components/SoundEngine";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/updates", label: "Updates" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound, playClick, playToneShift } =
    useSoundEngine();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="liquid-glass-nav sticky top-0 z-40 overflow-x-clip">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2.5 px-4 sm:px-6 lg:gap-3 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 text-ink-bright"
          onClick={() => {
            playClick();
            setMobileOpen(false);
          }}
        >
          <ArnobrazzLogo
            size={36}
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col whitespace-nowrap leading-tight">
            <span className="font-display text-base font-bold tracking-tight">
              Arnobrazz
            </span>
            <span className="text-[13px] font-medium text-ink-secondary">
              Software Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="liquid-glass-capsule hidden items-center gap-0.5 rounded-full p-1 xl:gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={playClick}
                className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-medium transition-[color,border-color,box-shadow] duration-200 xl:px-3.5 xl:text-[14px] ${
                  active
                    ? "liquid-glass-pill-active font-semibold text-ink-bright"
                    : "text-ink-secondary hover:bg-subtle/40 hover:text-ink-bright"
                }`}
              >
                {active && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                    aria-hidden="true"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Utility & Primary Actions */}
        <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
          <CommandPaletteTrigger />

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute studio audio" : "Enable studio audio"}
            className={`liquid-glass-subtle inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-medium transition-[color,border-color,box-shadow] ${
              soundEnabled
                ? "border-accent text-accent"
                : "text-ink-secondary hover:text-ink-bright"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">
              {soundEnabled ? "Sound On" : "Sound"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playToneShift(theme === "dark");
              toggleTheme();
            }}
            aria-label={
              mounted
                ? `Switch to ${theme === "light" ? "dark" : "light"} theme`
                : "Toggle color theme"
            }
            className="liquid-glass-subtle inline-flex h-10 min-w-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-medium text-ink-secondary transition-[color,border-color,box-shadow] hover:text-ink-bright"
          >
            {!mounted ? (
              <Sun className="h-4 w-4 opacity-70" aria-hidden="true" />
            ) : theme === "light" ? (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline lg:hidden xl:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline lg:hidden xl:inline">Light</span>
              </>
            )}
          </button>

          <Link
            href="/products"
            onClick={playClick}
            className="hidden h-10 shrink-0 items-center whitespace-nowrap rounded-xl bg-accent px-3 text-[13px] font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover sm:inline-flex xl:px-4 xl:text-sm"
          >
            Explore Products
          </Link>

          <button
            type="button"
            onClick={() => {
              playClick();
              setMobileOpen((v) => !v);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="liquid-glass-subtle inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-bright lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="liquid-glass-elevated border-x-0 border-b px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => {
                      playClick();
                      setMobileOpen(false);
                    }}
                    className={`block rounded-xl px-3.5 py-3 text-base font-medium ${
                      active
                        ? "liquid-glass-pill-active border-l-2 border-accent text-ink-bright"
                        : "text-ink-secondary hover:bg-subtle/60 hover:text-ink-bright"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <Link
              href="/products"
              onClick={() => {
                playClick();
                setMobileOpen(false);
              }}
              className="block w-full rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-ink hover:bg-accent-hover"
            >
              Explore Products
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
