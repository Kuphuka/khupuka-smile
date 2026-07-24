"use client";

import { useMemo, useState } from "react";
import { products, families, storageOptions, priceRange } from "@/lib/products";
import { formatZAR } from "@/lib/utils";
import ProductCard from "./ProductCard";

type SortKey = "newest" | "price-asc" | "price-desc";

export default function ProductGrid() {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>("all");
  const [storage, setStorage] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(priceRange.max);
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesQuery =
        query.trim().length === 0 ||
        `${p.name} ${p.storage} ${p.family}`.toLowerCase().includes(query.toLowerCase());
      const matchesFamily = family === "all" || p.family === family;
      const matchesStorage = storage === "all" || p.storage === storage;
      const matchesPrice = p.price <= maxPrice;
      return matchesQuery && matchesFamily && matchesStorage && matchesPrice;
    });

    list = [...list].sort((a, b) => {
      if (sort === "newest") return b.releaseOrder - a.releaseOrder;
      if (sort === "price-asc") return a.price - b.price;
      return b.price - a.price;
    });

    return list;
  }, [query, family, storage, maxPrice, sort]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-line/70 bg-haze/60 p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search iPhone model, e.g. “13 Pro” or “128GB”"
              className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-steel focus:border-ink"
              aria-label="Search products"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-line bg-white px-4 py-3 text-sm text-ink"
            aria-label="Sort products"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Sort: Lowest Price</option>
            <option value="price-desc">Sort: Highest Price</option>
          </select>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFamily("all")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                family === "all" ? "bg-ink text-white" : "bg-white text-graphite border border-line"
              }`}
            >
              All Models
            </button>
            {families.map((f) => (
              <button
                key={f.key}
                onClick={() => setFamily(f.key)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  family === f.key ? "bg-ink text-white" : "bg-white text-graphite border border-line"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <select
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              className="rounded-full border border-line bg-white px-4 py-2 text-xs text-ink"
              aria-label="Filter by storage"
            >
              <option value="all">All Storage</option>
              {storageOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <label className="flex items-center gap-2 text-xs text-graphite">
              Up to {formatZAR(maxPrice)}
              <input
                type="range"
                min={priceRange.min}
                max={priceRange.max}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-ink"
                aria-label="Filter by maximum price"
              />
            </label>
          </div>
        </div>
      </div>

      <p className="mb-6 text-sm text-steel">
        {filtered.length} {filtered.length === 1 ? "iPhone" : "iPhones"} available
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line py-24 text-center">
          <p className="text-base font-medium text-ink">No iPhones match those filters</p>
          <p className="mt-2 text-sm text-steel">Try widening your search or clearing a filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
