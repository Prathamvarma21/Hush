"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { COLLECTIONS, PRODUCTS, formatPrice } from "@/data/catalog";
import { useHushStore } from "@/store/useStore";

export function SearchOverlay() {
  const isSearchOpen = useHushStore((s) => s.isSearchOpen);
  const closeSearch = useHushStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const trimmed = query.trim().toLowerCase();
  const matchedProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.colorway.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchedCollections = useMemo(() => {
    if (!trimmed) return COLLECTIONS;
    return COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(trimmed) ||
        c.tagline.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search HUSH Catalogue"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-white px-6 py-8 sm:px-12"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="flex items-center justify-between border-b border-[#FCE8EE] pb-5">
              <div className="flex flex-1 items-center gap-4">
                <Search className="h-5 w-5 text-[#DB859F]" strokeWidth={1.75} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search silhouettes, finishes, or collections (e.g. Naomi, Chrome, Blush)..."
                  aria-label="Search handbags"
                  className="w-full bg-transparent font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111] placeholder:text-[#111111]/35 focus:outline-none sm:text-3xl"
                />
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/search${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ""}`}
                  onClick={closeSearch}
                  className="hidden rounded-full border border-[#DB859F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DB859F] transition-colors hover:bg-[#DB859F] hover:text-white sm:inline-flex"
                >
                  Full Results
                </Link>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-[280px_1fr]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Collections
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {matchedCollections.map((col) => (
                    <li key={col.slug}>
                      <Link
                        href={`/collections/${col.slug}`}
                        onClick={closeSearch}
                        className="group flex items-center justify-between border-b border-[#FCE8EE] pb-3 text-base font-medium text-[#111111] transition-colors hover:text-[#DB859F]"
                      >
                        <span>{col.title}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                  {matchedCollections.length === 0 && (
                    <li className="text-sm text-[#111111]/50">
                      No matching collections.
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Handbags ({matchedProducts.length})
                </p>
                {matchedProducts.length === 0 ? (
                  <p className="mt-6 text-base text-[#111111]/60">
                    No handbags found matching &ldquo;{query}&rdquo;. Try Sabrina, Brielle, Naomi, Celeste, or Nova.
                  </p>
                ) : (
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {matchedProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.handle}`}
                        onClick={closeSearch}
                        className="group flex flex-col items-center rounded-3xl bg-[#FCE8EE]/55 p-6 text-center transition-colors hover:bg-[#FCE8EE]"
                      >
                        <div className="relative h-44 w-44">
                          <Image
                            src={product.images.front}
                            alt={`${product.name} — ${product.colorway}`}
                            fill
                            sizes="176px"
                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <h3 className="mt-3 font-[family-name:var(--font-syne)] text-lg font-bold text-[#111111]">
                          {product.name}
                        </h3>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#111111]/60">
                          {product.colorway} — {formatPrice(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
