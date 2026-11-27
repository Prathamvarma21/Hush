import React from "react";
import Image from "next/image";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";
import { LiquidChromeCanvas } from "@/components/three/LiquidChromeCanvas";
import { HushWordmark } from "@/components/brand/HushWordmark";

export const metadata = {
  title: "About | HUSH Atelier",
  description:
    "Designed for individuality. Created for a future that refuses to look ordinary.",
};

export default function AboutPage() {
  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Hero Manifesto */}
        <div className="grid items-center gap-12 border-b border-[#FCE8EE] pb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              ABOUT HUSH ATELIER
            </span> */}
            <h1 className="mt-4 font-[family-name:var(--font-syne)] text-5xl font-extrabold leading-[0.94] tracking-tight text-[#111111] sm:text-7xl">
              Not Made to Blend In.
            </h1>
            <p className="mt-8 max-w-2xl font-[family-name:var(--font-editorial)] text-2xl leading-snug text-[#111111] sm:text-4xl">
              &ldquo;We believe accessories should be more than objects. They should be
              expressions of individuality, curiosity and imagination.&rdquo;
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#111111]/75">
              Inspired by the future and designed for the present, HUSH explores the space
              between fashion, sculpture and everyday functionality. Each silhouette begins
              as an architectural volume—tested in clay, cast hardware prototypes, and full-grain
              Italian calfskin—before entering limited studio production.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticPillCTA href="/shop" label="Explore Silhouettes" variant="pink" />
            </div>
          </div>

          {/* Interactive 3D Liquid Chrome Object Showcase */}
          <div className="flex flex-col items-center justify-center rounded-[40px] bg-[#FCE8EE]/70 p-8 lg:col-span-5">
            <LiquidChromeCanvas className="h-80 w-full sm:h-96" interactive />
            {/* <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
              Interactive 3D Study &mdash; Drag to Rotate Chrome Knot
            </p> */}
          </div>
        </div>

        {/* Visual Editorial Pair */}
        <div className="mt-20 grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#FCE8EE]">
            <Image
              src="/images/campaign/universe-pink-surreal.png"
              alt="HUSH Pink Surreal Architectural Study"
              fill
              sizes="(max-width: 768px) 92vw, 680px"
              className="object-cover"
            />
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#FCE8EE]">
            <Image
              src="/images/campaign/universe-chrome-mannequin.png"
              alt="HUSH Chrome Sculpture Study"
              fill
              sizes="(max-width: 768px) 92vw, 680px"
              className="object-cover"
            />
          </div>
        </div>

        {/* What We Do / Craftsmanship Pillars */}
        <section id="craft" className="mt-24 border-t border-[#FCE8EE] pt-16">
          {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            WHAT WE DO
          </span> */}
          <h2 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Three Pillars of Form
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Sculptural Leathercraft",
                body: "Curved bowling silhouettes and crescent forms supported by concealed memory-core ribbing so every curve retains museum-grade tension.",
              },
              {
                num: "02",
                title: "Liquid Chrome Hardware",
                body: "Custom CNC-milled zinc alloy clasps, rolled strap bridges, and mirror-foil finishes engineered to echo industrial jewelry.",
              },
              {
                num: "03",
                title: "Considered Utility",
                body: "Beneath the futuristic exterior sits bonded blush micro-suede organization built for everyday phones, cards, keys, and compacts.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-[32px] bg-[#FCE8EE]/65 p-8"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DB859F]">
                  {item.num}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111111]/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-center text-center">
            <HushWordmark variant="pink" className="h-16 w-auto sm:h-24" />
            <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[#111111]/55">
              Future-Forward Luxury Accessories
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
