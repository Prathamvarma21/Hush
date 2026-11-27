"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { useHushStore } from "@/store/useStore";
import type { Product } from "@/types/commerce";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const galleryImages = [
    { label: "Front Elevation", src: product.images.front, transparent: true },
    { label: "Craft & Stitching", src: product.images.side, transparent: true },
    ...(product.images.detail
      ? [{ label: "Macro Hardware", src: product.images.detail, transparent: true }]
      : []),
    { label: "Studio Campaign", src: product.images.editorial, transparent: false },
  ];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const hydrated = useHydrated();
  const addToCart = useHushStore((s) => s.addToCart);
  const toggleWishlist = useHushStore((s) => s.toggleWishlist);
  const wishlist = useHushStore((s) => s.wishlist);

  const selectedVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const wishlisted = hydrated && wishlist.includes(product.id);
  const currentImg = galleryImages[activeImageIdx] ?? galleryImages[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <div className="bg-white pb-28 pt-8 sm:pt-12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/65 transition-colors hover:text-[#DB859F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shop</span>
          </Link>

          <Link
            href={`/collections/${product.collectionSlug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F] hover:underline"
          >
            View Collection
          </Link>
        </div>

        {/* Main Product Split */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Gallery with Interactive Zoom */}
          <div className="lg:col-span-7">
            <div
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomed(false)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setZoomed((z) => !z);
                }
              }}
              aria-label={zoomed ? "Zoom out product image" : "Zoom in product image"}
              className={`relative aspect-square w-full overflow-hidden rounded-[40px] bg-[#FCE8EE]/75 ${
                zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out"
                style={{
                  transform: zoomed ? "scale(1.85)" : "scale(1)",
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
              >
                <Image
                  src={currentImg.src}
                  alt={`${product.name} — ${currentImg.label}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 760px"
                  className={
                    currentImg.transparent ? "object-contain p-8 sm:p-14" : "object-cover"
                  }
                />
              </div>

              <span className="pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                <span>{zoomed ? "Click to Reset" : "Click to Zoom"}</span>
              </span>
            </div>

            {/* Thumbnail Selector */}
            <div className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-4">
              {galleryImages.map((img, idx) => (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => {
                    setActiveImageIdx(idx);
                    setZoomed(false);
                  }}
                  aria-label={`View ${img.label}`}
                  className={`relative aspect-square cursor-pointer overflow-hidden rounded-2xl border-2 transition-all ${
                    activeImageIdx === idx
                      ? "border-[#DB859F] bg-[#FCE8EE]"
                      : "border-transparent bg-[#FCE8EE]/50 hover:border-[#F2B4C6]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    sizes="180px"
                    className={img.transparent ? "object-contain p-3" : "object-cover"}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Purchase & Atelier Spec */}
          <div className="flex flex-col lg:col-span-5">
            <h1 className="font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm uppercase tracking-[0.16em] text-[#111111]/60">
              {product.subtitle} &mdash; {selectedVariant.colorName}
            </p>

            <div className="mt-5 flex items-baseline gap-4">
              <span className="font-[family-name:var(--font-syne)] text-3xl font-bold text-[#111111]">
                {formatPrice(selectedVariant.price)}
              </span>
              <span className="text-xs uppercase tracking-[0.14em] text-[#111111]/55">
                SKU {selectedVariant.sku}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#111111]/80">
              {product.shortDescription}
            </p>

            {/* Colour / Edition Selector */}
            <div className="mt-8 border-t border-[#FCE8EE] pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
                Colour &amp; Hardware Edition:{" "}
                <span className="text-[#DB859F]">{selectedVariant.title}</span>
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? "border-[#DB859F] bg-[#FCE8EE]/70 text-[#111111]"
                          : "border-[#111111]/15 bg-white text-[#111111]/75 hover:border-[#DB859F]"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.colorHex }}
                      />
                      <span>{variant.colorName}</span>
                      {selected && <Check className="h-3.5 w-3.5 text-[#DB859F]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart + Wishlist */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-[#FCE8EE] px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#111111] hover:bg-[#FCE8EE]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[34px] text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#111111] hover:bg-[#FCE8EE]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, selectedVariant, quantity)}
                className="flex-1 cursor-pointer rounded-full bg-[#DB859F] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#c9728d]"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Bag &mdash; {formatPrice(selectedVariant.price * quantity)}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F]"
              >
                <Heart
                  className="h-5 w-5"
                  fill={wishlisted ? "#DB859F" : "none"}
                  color={wishlisted ? "#DB859F" : "currentColor"}
                />
              </button>
            </div>

            {/* Editorial Story & Specs */}
            <div className="mt-10 space-y-8 border-t border-[#FCE8EE] pt-8">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Design Story
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/75">
                  {product.editorialStory}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Materials &amp; Craftsmanship
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#111111]/80">
                  {[...product.materials, ...product.craftsmanshipNotes].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB859F]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  Dimensions
                </h2>
                <dl className="mt-3 grid grid-cols-2 gap-4 rounded-2xl bg-[#FCE8EE]/50 p-4 text-xs sm:grid-cols-4">
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-[#111111]/55">Width</dt>
                    <dd className="mt-1 font-semibold text-[#111111]">
                      {product.dimensions.widthCm} cm
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-[#111111]/55">Height</dt>
                    <dd className="mt-1 font-semibold text-[#111111]">
                      {product.dimensions.heightCm} cm
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-[#111111]/55">Depth</dt>
                    <dd className="mt-1 font-semibold text-[#111111]">
                      {product.dimensions.depthCm} cm
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.12em] text-[#111111]/55">Weight</dt>
                    <dd className="mt-1 font-semibold text-[#111111]">
                      {product.dimensions.weightG} g
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-28 border-t border-[#FCE8EE] pt-16">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
                Pair With
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Related Silhouettes
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DB859F] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/product/${rel.handle}`}
                className="group block pt-6"
              >
                <div className="hush-arch-frame flex h-[320px] flex-col justify-end bg-[#FCE8EE]/75 p-5 transition-colors group-hover:bg-[#FCE8EE]">
                  <div className="relative -mt-20 mb-3 h-[210px] w-full">
                    <Image
                      src={rel.images.front}
                      alt={rel.name}
                      fill
                      sizes="280px"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[#111111]">
                        {rel.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#111111]/60">
                        {rel.colorway}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-syne)] text-base font-bold text-[#111111]">
                      {formatPrice(rel.price)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
