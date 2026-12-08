"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FLAGSHIP_PRODUCTS,
  type ProductCategory,
} from "@/data/products";
import { ProductShowcaseCard } from "@/components/ProductShowcaseCard";
import { useSoundEngine } from "@/components/SoundEngine";

const FILTER_OPTIONS: Array<"All" | ProductCategory> = [
  "All",
  "Mobile Applications",
  "Desktop Applications",
  "Android TV Applications",
  "Developer Tools",
  "Productivity Utilities",
  "Open-Source Software",
];

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { playClick } = useSoundEngine();

  const paramCat = searchParams.get("category");
  const selected: "All" | ProductCategory = FILTER_OPTIONS.includes(
    paramCat as ProductCategory
  )
    ? (paramCat as ProductCategory)
    : "All";

  const filtered = useMemo(() => {
    if (selected === "All") return FLAGSHIP_PRODUCTS;
    return FLAGSHIP_PRODUCTS.filter(
      (p) => p.primaryCategory === selected || p.categories.includes(selected)
    );
  }, [selected]);

  const setCategory = (cat: "All" | ProductCategory) => {
    playClick();
    if (cat === "All") {
      router.push("/products", { scroll: false });
    } else {
      router.push(`/products?category=${encodeURIComponent(cat)}`, {
        scroll: false,
      });
    }
  };

  return (
    <div>
      {/* Category Filter Strip */}
      <div className="liquid-glass flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="group"
          aria-label="Filter products by category"
        >
          {FILTER_OPTIONS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selected === category}
              onClick={() => setCategory(category)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-[color,border-color,box-shadow] sm:px-4 sm:py-2 sm:text-sm ${
                selected === category
                  ? "bg-accent font-semibold text-accent-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-8px_var(--accent)]"
                  : "liquid-glass-subtle text-ink-secondary hover:text-ink-bright"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="shrink-0 text-sm font-medium text-ink-secondary tabular-nums">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </span>
      </div>

      {/* Product Showcase List */}
      <div className="mt-10 space-y-10">
        {filtered.map((product, index) => (
          <ProductShowcaseCard
            key={product.slug}
            product={product}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
