"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertCircle, Check, Lock } from "lucide-react";
import { formatPrice } from "@/data/catalog";
import { useHydrated } from "@/hooks/useHydrated";
import { selectCartSubtotal, useHushStore } from "@/store/useStore";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export default function CheckoutPage() {
  const hydrated = useHydrated();
  const rawCart = useHushStore((s) => s.cart);
  const rawSubtotal = useHushStore(selectCartSubtotal);
  const clearCart = useHushStore((s) => s.clearCart);
  const cart = hydrated ? rawCart : [];
  const subtotal = hydrated ? rawSubtotal : 0;

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const shippingCost = cart.length === 0 ? 0 : shippingMethod === "express" ? 28 : 0;
  const total = subtotal + shippingCost;

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !address.trim()) return;
    const ref = `HUSH-DEMO-${Math.floor(100000 + Math.random() * 899999)}`;
    setConfirmedTotal(total);
    setOrderRef(ref);
    clearCart();
  };

  if (orderRef) {
    return (
      <div className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DB859F] text-white">
            <Check className="h-7 w-7" />
          </div>
          <span className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            DEMO ORDER CONFIRMATION
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-syne)] text-4xl font-extrabold text-[#111111] sm:text-5xl">
            Thank you, {fullName}.
          </h1>
          <p className="mt-4 text-base text-[#111111]/70">
            Simulated order <strong className="text-[#111111]">{orderRef}</strong> ({formatPrice(confirmedTotal)}) has been created in demo mode. No payment was processed and no card was charged.
          </p>
          <div className="mt-10">
            <MagneticPillCTA href="/shop" label="Return to Shop" variant="pink" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-28 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 md:px-14">
        {/* Clear Demo Notice */}
        <div className="mb-10 flex items-start gap-3 rounded-3xl border border-[#DB859F] bg-[#FCE8EE] px-6 py-4 text-sm text-[#111111]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DB859F]" />
          <div>
            <p className="font-semibold uppercase tracking-[0.12em] text-[#DB859F] text-xs">
              Demo Checkout Environment &mdash; Not Live Payment Processing
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#111111]/80">
              This interactive storefront simulates a luxury Shopify-ready checkout flow. Do not enter real payment credentials; placing an order creates a local simulated receipt only.
            </p>
          </div>
        </div>

        <h1 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="mt-12 rounded-[36px] bg-[#FCE8EE]/60 p-12 text-center">
            <p className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
              Your bag is empty.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex rounded-full bg-[#DB859F] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              Add a Handbag First
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceDemoOrder} className="mt-12 grid gap-12 lg:grid-cols-12">
            {/* Left: Form */}
            <div className="space-y-10 lg:col-span-7">
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  01 / Client Details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    aria-label="Full Name"
                    className="rounded-2xl border border-[#FCE8EE] bg-white px-4 py-3.5 text-sm focus:border-[#DB859F] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="rounded-2xl border border-[#FCE8EE] bg-white px-4 py-3.5 text-sm focus:border-[#DB859F] focus:outline-none"
                  />
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  02 / Shipping Destination
                </h2>
                <div className="mt-4 space-y-4">
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street Address"
                    aria-label="Street Address"
                    className="w-full rounded-2xl border border-[#FCE8EE] bg-white px-4 py-3.5 text-sm focus:border-[#DB859F] focus:outline-none"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      aria-label="City"
                      className="rounded-2xl border border-[#FCE8EE] bg-white px-4 py-3.5 text-sm focus:border-[#DB859F] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={postal}
                      onChange={(e) => setPostal(e.target.value)}
                      placeholder="Postal Code"
                      aria-label="Postal Code"
                      className="rounded-2xl border border-[#FCE8EE] bg-white px-4 py-3.5 text-sm focus:border-[#DB859F] focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  03 / Delivery Tier
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("standard")}
                    className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                      shippingMethod === "standard"
                        ? "border-[#DB859F] bg-[#FCE8EE]/70"
                        : "border-[#FCE8EE] bg-white"
                    }`}
                  >
                    <div className="flex justify-between font-semibold text-sm">
                      <span>Atelier Courier</span>
                      <span>Complimentary</span>
                    </div>
                    <p className="mt-1 text-xs text-[#111111]/60">
                      3&ndash;5 business days with dust bag &amp; archival box
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod("express")}
                    className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                      shippingMethod === "express"
                        ? "border-[#DB859F] bg-[#FCE8EE]/70"
                        : "border-[#FCE8EE] bg-white"
                    }`}
                  >
                    <div className="flex justify-between font-semibold text-sm">
                      <span>Priority Air</span>
                      <span>$28</span>
                    </div>
                    <p className="mt-1 text-xs text-[#111111]/60">
                      1&ndash;2 business days insured express dispatch
                    </p>
                  </button>
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                  04 / Simulated Payment Method (Demo Only)
                </h2>
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#FCE8EE] bg-[#FCE8EE]/40 p-5 text-sm">
                  <div className="flex items-center gap-3">
                    <Lock className="h-4 w-4 text-[#DB859F]" />
                    <span>Demo Card &bull;&bull;&bull;&bull; 4242 (No real payment processor connected)</span>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DB859F]">
                    Simulated
                  </span>
                </div>
              </section>
            </div>

            {/* Right: Summary */}
            <aside className="h-fit rounded-[36px] bg-[#FCE8EE] p-8 lg:col-span-5">
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-[#111111]">
                Bag Summary
              </h2>

              <ul className="mt-6 divide-y divide-[#DB859F]/20">
                {cart.map((item) => (
                  <li key={item.key} className="flex items-center gap-4 py-4">
                    <div className="relative h-16 w-16 shrink-0 rounded-2xl bg-white p-2">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-[family-name:var(--font-syne)] text-base font-bold text-[#111111]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#111111]/65">
                        {item.colorName} &times; {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#111111]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 space-y-3 border-t border-[#DB859F]/25 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#111111]/70">Subtotal</dt>
                  <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#111111]/70">Shipping</dt>
                  <dd className="font-semibold">
                    {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 text-lg font-bold">
                  <dt>Total (Demo)</dt>
                  <dd className="font-[family-name:var(--font-syne)] text-2xl">
                    {formatPrice(total)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="mt-8 w-full cursor-pointer rounded-full bg-[#DB859F] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#c9728d]"
              >
                Place Demo Order &mdash; {formatPrice(total)}
              </button>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
