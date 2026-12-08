"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function ClientRedirect({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  const router = useRouter();

  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
      <div className="liquid-glass-elevated w-full rounded-2xl p-8">
        <p className="text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
          Redirecting
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-bright">
          Taking you to {label}
        </h1>
        <p className="mt-3 text-[15px] text-ink-secondary">
          If your browser does not redirect automatically, continue directly below.
        </p>
        <Link
          href={to}
          className="mt-6 inline-flex items-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
        >
          Open {label}
        </Link>
      </div>
    </div>
  );
}
