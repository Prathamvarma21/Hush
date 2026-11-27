"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS, formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { useHushStore } from "@/store/useStore";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export default function WishlistPage() {
  const hydrated = useHydrated();
  const wishlistIds = useHushStore((s) => s.wishlist);
  const toggleWishlist = useHushStore((s) => s.toggleWishlist);
  const addToCart = useHushStore((s) => s.addToCart);

  const savedProducts = hydrated ? PRODUCTS.filter((p) => wishlistIds.includes(p.id)) : [];

  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="border-b border-[#FCE8EE] pb-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            SAVED PIECES
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
            Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE8EE] text-[#DB859F]">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
              No saved silhouettes yet.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-[#111111]/65">
              Tap the heart icon on any HUSH handbag to curate your personal wishlist.
            </p>
            <div className="mt-8">
              <MagneticPillCTA href="/shop" label="Explore Handbags" variant="pink" />
            </div>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {savedProducts.map((product) => (
              <article key={product.id} className="pt-8">
                <div className="hush-arch-frame flex h-[400px] flex-col justify-end bg-[#FCE8EE] p-7">
                  <Link
                    href={`/product/${product.handle}`}
                    className="relative -mt-28 mb-4 h-[260px] w-full"
                  >
                    <Image
                      src={product.images.front}
                      alt={product.name}
                      fill
                      sizes="360px"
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

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#DB859F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c9728d]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id, product.name)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] transition-colors hover:text-[#DB859F]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
