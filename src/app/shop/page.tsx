"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { COLLECTIONS, PRODUCTS, formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { useHushStore } from "@/store/useStore";
import type { CollectionSlug } from "@/types/commerce";

type SortMode = "featured" | "price-asc" | "price-desc";

export default function ShopPage() {
  const [selectedCollection, setSelectedCollection] = useState<CollectionSlug | "all">("all");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const hydrated = useHydrated();
  const addToCart = useHushStore((s) => s.addToCart);
  const toggleWishlist = useHushStore((s) => s.toggleWishlist);
  const wishlist = useHushStore((s) => s.wishlist);

  const filteredProducts = useMemo(() => {
    let list =
      selectedCollection === "all"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.collectionSlug === selectedCollection);

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCollection, sortBy]);

  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Editorial Shop Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#FCE8EE] pb-10 lg:flex-row lg:items-end">
          <div>
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              HUSH / COMPLETE ARCHIVE
            </span> */}
            <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-7xl">
              Explore All Silhouettes
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#111111]/65 sm:text-base">
            Every HUSH edition is produced in numbered batches with architectural leather paneling and bespoke silver hardware.
          </p>
        </div>

        {/* Filter & Sort Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by collection">
            <button
              type="button"
              onClick={() => setSelectedCollection("all")}
              className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                selectedCollection === "all"
                  ? "bg-[#DB859F] text-white"
                  : "bg-[#FCE8EE] text-[#111111] hover:bg-[#F2B4C6]"
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => setSelectedCollection(col.slug)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selectedCollection === col.slug
                    ? "bg-[#DB859F] text-white"
                    : "bg-[#FCE8EE] text-[#111111] hover:bg-[#F2B4C6]"
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="shop-sort" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/55">
              Sort
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="rounded-full border border-[#FCE8EE] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111] focus:border-[#DB859F] focus:outline-none"
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid using Signature Arch Frames */}
        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isHovered = hoveredId === product.id;
            const wishlisted = hydrated && wishlist.includes(product.id);
            return (
              <article
                key={product.id}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex flex-col pt-10"
              >
                <div className="hush-arch-frame relative flex h-[410px] w-full flex-col justify-end bg-[#FCE8EE] px-7 pb-7 pt-24 transition-colors duration-300 group-hover:bg-[#fce2ea]">
                  <div className="pointer-events-none absolute top-6 right-6 left-6 z-20 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id, product.name)}
                      aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                      className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] transition-transform hover:scale-110 hover:text-[#DB859F]"
                    >
                      <Heart
                        className="h-4 w-4"
                        fill={wishlisted ? "#DB859F" : "none"}
                        color={wishlisted ? "#DB859F" : "currentColor"}
                      />
                    </button>
                  </div>

                  <Link
                    href={`/product/${product.handle}`}
                    className="relative -mt-36 mb-4 flex h-[290px] w-full items-center justify-center"
                  >
                    <Image
                      src={product.images.front}
                      alt={`${product.name} — ${product.colorway}`}
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      className={`object-contain transition-all duration-500 ${
                        isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
                      }`}
                    />
                    <Image
                      src={product.images.side}
                      alt={`${product.name} detail view`}
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      className={`object-contain transition-all duration-500 ${
                        isHovered ? "scale-110 opacity-100" : "scale-95 opacity-0"
                      }`}
                    />
                  </Link>

                  <div className="mt-auto">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${product.handle}`}
                          className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111] hover:text-[#DB859F]"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#111111]/60">
                          {product.colorway}
                        </p>
                      </div>
                      <span className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <Link
                        href={`/product/${product.handle}`}
                        className="inline-flex items-center rounded-full border border-[#111111]/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111] hover:border-[#DB859F] hover:text-[#DB859F]"
                      >
                        Learn More
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#DB859F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c9728d]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
