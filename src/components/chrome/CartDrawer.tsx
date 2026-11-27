"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import {
  selectCartCount,
  selectCartSubtotal,
  useHushStore,
} from "@/store/useStore";

export function CartDrawer() {
  const hydrated = useHydrated();
  const isCartOpen = useHushStore((s) => s.isCartOpen);
  const closeCart = useHushStore((s) => s.closeCart);
  const rawCart = useHushStore((s) => s.cart);
  const updateQuantity = useHushStore((s) => s.updateQuantity);
  const removeFromCart = useHushStore((s) => s.removeFromCart);
  const rawCount = useHushStore(selectCartCount);
  const rawSubtotal = useHushStore(selectCartSubtotal);
  const cart = hydrated ? rawCart : [];
  const count = hydrated ? rawCount : 0;
  const subtotal = hydrated ? rawSubtotal : 0;

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeCart}
            className="fixed inset-0 z-[75] bg-[#111111]/35"
            aria-hidden="true"
          />

          <motion.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col bg-white border-l border-[#FCE8EE]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#FCE8EE] px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--font-syne)] text-lg font-bold tracking-tight text-[#111111]">
                  YOUR BAG
                </span>
                <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#FCE8EE] px-2 text-xs font-semibold text-[#DB859F]">
                  {count}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE8EE] text-[#DB859F]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <p className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
                    Your bag is currently empty.
                  </p>
                  <p className="mt-2 max-w-[260px] text-sm text-[#111111]/65">
                    Explore HUSH sculptural leather and liquid-chrome silhouettes.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#DB859F] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#c9728d]"
                  >
                    Explore Shop
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-[#FCE8EE]">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                      <Link
                        href={`/product/${item.handle}`}
                        onClick={closeCart}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#FCE8EE]/70 p-2"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-contain"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.handle}`}
                              onClick={closeCart}
                              className="font-[family-name:var(--font-syne)] text-base font-bold text-[#111111] hover:text-[#DB859F]"
                            >
                              {item.name}
                            </Link>
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#111111]/65">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full border border-black/15"
                                style={{ backgroundColor: item.colorHex }}
                              />
                              <span>{item.colorName}</span>
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-[#111111]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#FCE8EE] px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label={`Decrease quantity for ${item.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#111111] hover:bg-[#FCE8EE]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[26px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label={`Increase quantity for ${item.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#111111] hover:bg-[#FCE8EE]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#111111]/55 transition-colors hover:text-[#DB859F]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#FCE8EE] bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.14em] text-[#111111]/65">
                    Subtotal
                  </span>
                  <span className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#111111]/55">
                  Complimentary atelier dust bag & shipping calculation at checkout (Demo storefront).
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center rounded-full border border-[#111111]/15 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#DB859F] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c9728d]"
                  >
                    Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
