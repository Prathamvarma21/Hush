import React from "react";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export const metadata = {
  title: "Shipping & Returns | HUSH",
};

export default function ShippingReturnsPage() {
  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
          CLIENT CARE
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
          Shipping &amp; Returns
        </h1>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#111111]/75">
          <section>
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
              Atelier Dispatch &amp; Packaging
            </h2>
            <p className="mt-2">
              Every HUSH handbag ships in a custom rigid blush archival box accompanied by a protective organic cotton dust bag and care card. Standard courier dispatch is complimentary worldwide.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
              14-Day Sculptural Condition Returns
            </h2>
            <p className="mt-2">
              Unworn handbags in original packaging with protective hardware films intact may be returned or exchanged within 14 days of delivery.
            </p>
          </section>
        </div>

        <div className="mt-12">
          <MagneticPillCTA href="/shop" label="Return to Shop" variant="pink" />
        </div>
      </div>
    </div>
  );
}
