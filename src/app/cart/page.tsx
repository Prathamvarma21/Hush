"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { selectCartSubtotal, useHushStore } from "@/store/useStore";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export default function CartPage() {
  const hydrated = useHydrated();
  const rawCart = useHushStore((s) => s.cart);
  const updateQuantity = useHushStore((s) => s.updateQuantity);
  const removeFromCart = useHushStore((s) => s.removeFromCart);
  const rawSubtotal = useHushStore(selectCartSubtotal);
  const cart = hydrated ? rawCart : [];
  const subtotal = hydrated ? rawSubtotal : 0;

  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="border-b border-[#FCE8EE] pb-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            HUSH BAG
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
            Shopping Bag
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE8EE] text-[#DB859F]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
              Your shopping bag is empty.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-[#111111]/65">
              Discover sculptural silhouettes from our five signature handbag icons.
            </p>
            <div className="mt-8">
              <MagneticPillCTA href="/shop" label="Browse Collection" variant="pink" />
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            {/* Items */}
            <div className="divide-y divide-[#FCE8EE] lg:col-span-8">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col gap-6 py-8 first:pt-0 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/product/${item.handle}`}
                    className="relative h-36 w-36 shrink-0 rounded-3xl bg-[#FCE8EE]/75 p-4"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="144px"
                      className="object-contain"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <Link
                        href={`/product/${item.handle}`}
                        className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111] hover:text-[#DB859F]"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-1 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#111111]/60">
                        <span
                          className="inline-block h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span>{item.variantTitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#111111]/45">SKU {item.sku}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="inline-flex items-center rounded-full border border-[#FCE8EE] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[#FCE8EE]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[#FCE8EE]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="min-w-[72px] text-right font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
                        {formatPrice(item.price * item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cursor-pointer text-[#111111]/45 transition-colors hover:text-[#DB859F]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-[36px] bg-[#FCE8EE] p-8 lg:col-span-4">
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-[#111111]">
                Order Summary
              </h2>

              <dl className="mt-6 space-y-4 border-b border-[#DB859F]/25 pb-6 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#111111]/70">Subtotal</dt>
                  <dd className="font-semibold text-[#111111]">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#111111]/70">Atelier Packaging</dt>
                  <dd className="font-semibold text-[#DB859F]">Complimentary</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#111111]/70">Shipping</dt>
                  <dd className="text-[#111111]/70">Calculated at checkout</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                  Estimated Total
                </span>
                <span className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-[#111111]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DB859F] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#c9728d]"
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-4 text-center text-[11px] text-[#111111]/55">
                Interactive demo checkout &mdash; no live charges are processed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
