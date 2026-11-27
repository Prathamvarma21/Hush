"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Heart, ShoppingBag } from "lucide-react";
import { PRODUCTS, TAB_PRODUCT_ORDER, formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { useHushStore } from "@/store/useStore";
import type { CategoryTabId, Product } from "@/types/commerce";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_TABS: { id: CategoryTabId; label: string }[] = [
  { id: "editors-choice", label: "Editors' Choice" },
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "bestsellers", label: "Bestsellers" },
];

function ProductArchCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const hydrated = useHydrated();
  const addToCart = useHushStore((s) => s.addToCart);
  const toggleWishlist = useHushStore((s) => s.toggleWishlist);
  const wishlist = useHushStore((s) => s.wishlist);
  const wishlisted = hydrated && wishlist.includes(product.id);

  return (
    <article
      data-arch-card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col pt-10 sm:pt-12"
    >
      {/* Tall softly rounded light-pink arch frame (#FCE8EE) */}
      <div className="hush-arch-frame relative flex h-[390px] w-full flex-col justify-end bg-[#FCE8EE] px-6 pb-6 pt-28 transition-colors duration-500 group-hover:bg-[#fff4f7] sm:h-[430px]">
        {/* Top wishlist action */}
        <div className="pointer-events-none absolute top-6 right-5 left-5 z-20 flex items-center justify-end">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 hover:scale-110 hover:text-[#DB859F]"
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={wishlisted ? "#DB859F" : "none"}
              color={wishlisted ? "#DB859F" : "currentColor"}
            />
          </button>
        </div>

        {/* Floating Handbag partially extending outside the arch frame */}
        <Link
          href={`/product/${product.handle}`}
          aria-label={`View ${product.name} — ${product.colorway}`}
          className="relative -mt-36 mb-4 flex h-[285px] w-full items-center justify-center sm:-mt-40 sm:h-[310px]"
        >
          {/* Front View */}
          <div
            className={`absolute inset-0 transition-all duration-500 ease-out ${
              hovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <Image
              src={product.images.front}
              alt={`${product.name} — ${product.colorway}`}
              fill
              sizes="(max-width: 768px) 85vw, 380px"
              className="object-contain"
            />
          </div>

          {/* Hover Detail / Angle View */}
          <div
            className={`absolute inset-0 transition-all duration-500 ease-out ${
              hovered ? "scale-110 opacity-100" : "scale-95 opacity-0"
            }`}
          >
            <Image
              src={product.images.side}
              alt={`${product.name} craftsmanship angle`}
              fill
              sizes="(max-width: 768px) 85vw, 380px"
              className="object-contain"
            />
          </div>
        </Link>

        {/* Product Info & Hover Shopping Controls */}
        <div className="relative z-20 mt-auto">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <Link
                href={`/product/${product.handle}`}
                className="font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-[#111111] transition-colors hover:text-[#DB859F]"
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

          <div className="mt-4 flex items-center justify-between gap-2">
            <Link
              href={`/product/${product.handle}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F]"
            >
              <span>Learn More</span>
            </Link>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#DB859F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#c9728d] ${
                hovered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-0 opacity-95 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Section 04 — New Arrivals
 * Signature pink (#DB859F) horizontal showcase with 3 editorial tabs and 3-up desktop arch cards.
 */
export function NewArrivalsSection() {
  const [activeTab, setActiveTab] = useState<CategoryTabId>("new-arrivals");
  const [startIndex, setStartIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const orderedProducts = useMemo(() => {
    const order = TAB_PRODUCT_ORDER[activeTab];
    return order
      .map((handle) => PRODUCTS.find((p) => p.handle === handle))
      .filter((p): p is Product => Boolean(p));
  }, [activeTab]);

  // Display 3 simultaneously on desktop by cycling smoothly across our 5 products
  const visibleDesktop = useMemo(() => {
    const len = orderedProducts.length;
    return [
      orderedProducts[startIndex % len],
      orderedProducts[(startIndex + 1) % len],
      orderedProducts[(startIndex + 2) % len],
    ];
  }, [orderedProducts, startIndex]);

  useEffect(() => {
    setStartIndex(0);
  }, [activeTab]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-arch-card]", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setStartIndex(
      (prev) => (prev - 1 + orderedProducts.length) % orderedProducts.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % orderedProducts.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="section-new-arrivals"
      className="relative overflow-hidden bg-[#DB859F] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Top Row: Category Tabs + Circular Carousel Arrows */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div
            role="tablist"
            aria-label="Product Showcase Categories"
            className="flex flex-wrap items-baseline gap-6 sm:gap-10"
          >
            <h2 id="section-new-arrivals" className="sr-only">
              Featured Handbags
            </h2>
            {CATEGORY_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer font-[family-name:var(--font-syne)] tracking-tight transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    active
                      ? "text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
                      : "text-xl font-medium text-white/65 hover:text-white sm:text-2xl"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous handbags"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next handbags"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3-Up Desktop Carousel Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {visibleDesktop.map((product, idx) => (
            <div
              key={`${activeTab}-${product.id}`}
              className={idx === 2 ? "hidden lg:block" : idx === 1 ? "hidden md:block" : "block"}
            >
              <ProductArchCard product={product} />
            </div>
          ))}
        </div>

        {/* Subtle Progress & Full Catalogue Link */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-8">
          <div className="flex items-center gap-2">
            {orderedProducts.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Focus ${p.name}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  startIndex === idx ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-75"
          >
            <span>Shop All 5 Silhouettes</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
