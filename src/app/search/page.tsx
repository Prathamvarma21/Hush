"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon, ShoppingBag } from "lucide-react";
import { COLLECTIONS, PRODUCTS, formatPrice } from "@/data/catalog";
import { useHushStore } from "@/store/useStore";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const addToCart = useHushStore((s) => s.addToCart);

  useEffect(() => {
    setQuery(initialQ);
  }, [initialQ]);

  const term = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!term) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.colorway.toLowerCase().includes(term) ||
        p.subtitle.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term) ||
        p.materials.some((m) => m.toLowerCase().includes(term))
    );
  }, [term]);

  const matchingCollections = useMemo(() => {
    if (!term) return COLLECTIONS;
    return COLLECTIONS.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term)
    );
  }, [term]);

  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
          CATALOGUE SEARCH
        </span>
        <div className="mt-4 flex items-center gap-4 border-b-2 border-[#111111] pb-4 focus-within:border-[#DB859F]">
          <SearchIcon className="h-6 w-6 text-[#DB859F]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Sabrina, Brielle, Naomi, Celeste, Nova, Chrome, Blush..."
            aria-label="Search HUSH catalogue"
            className="w-full bg-transparent font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111] placeholder:text-[#111111]/30 focus:outline-none sm:text-4xl"
          />
        </div>

        <div className="mt-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111111]/60">
            Handbag Silhouettes ({matchingProducts.length})
          </h2>

          {matchingProducts.length === 0 ? (
            <p className="mt-8 text-base text-[#111111]/65">
              No handbags matched &ldquo;{query}&rdquo;. Clear your search or explore all 5 signature designs.
            </p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {matchingProducts.map((product) => (
                <article key={product.id} className="pt-8">
                  <div className="hush-arch-frame flex h-[390px] flex-col justify-end bg-[#FCE8EE] p-7">
                    <Link
                      href={`/product/${product.handle}`}
                      className="relative -mt-28 mb-4 h-[250px] w-full"
                    >
                      <Image
                        src={product.images.front}
                        alt={product.name}
                        fill
                        sizes="340px"
                        className="object-contain transition-transform duration-500 hover:scale-105"
                      />
                    </Link>

                    <div className="flex items-baseline justify-between">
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

                    <div className="mt-4 flex items-center justify-between">
                      <Link
                        href={`/product/${product.handle}`}
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] underline decoration-[#DB859F] underline-offset-4"
                      >
                        Inspect
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#DB859F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {matchingCollections.length > 0 && (
          <div className="mt-20 border-t border-[#FCE8EE] pt-12">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111111]/60">
              Matching Collections ({matchingCollections.length})
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {matchingCollections.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="rounded-3xl bg-[#FCE8EE]/65 p-6 transition-colors hover:bg-[#FCE8EE]"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                    {col.eyebrow}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#111111]/65">{col.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SearchContent />
    </Suspense>
  );
}
