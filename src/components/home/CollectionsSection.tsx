"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 06 — Our Collections
 * Three large asymmetric rounded editorial campaign cards with image scaling,
 * animated text reveal, and directional arrows on hover.
 */
export function CollectionsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-collection-card]", {
        y: 50,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collections"
      aria-labelledby="section-collections"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#FCE8EE] pb-8 md:flex-row md:items-end">
          <div>
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              06 / Curated Worlds
            </span> */}
            <h2
              id="section-collections"
              className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl"
            >
              Our Collections
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#111111]/65">
            Three signature material languages—liquid chrome, dusty rose calfskin, and sculptural stark contrast.
          </p>
        </div>

        {/* Asymmetric Staggered Editorial Layout */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {COLLECTIONS.map((col, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-5 md:mt-0"
                : idx === 1
                  ? "md:col-span-4 md:mt-16"
                  : "md:col-span-3 md:mt-6";

            const aspectClass =
              idx === 0
                ? "aspect-[4/5]"
                : idx === 1
                  ? "aspect-[3/4]"
                  : "aspect-[4/5] md:aspect-[3/5]";

            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                data-collection-card
                className={`group relative block ${spanClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]`}
              >
                <div
                  className={`relative overflow-hidden rounded-[36px] bg-[#FCE8EE] ${aspectClass}`}
                >
                  <Image
                    src={col.heroImage}
                    alt={`${col.title} — ${col.tagline}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 480px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle flat bottom editorial scrim purely for white legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-44 bg-[#111111]/35 transition-opacity duration-500 group-hover:bg-[#111111]/45" />

                  {/* Animated Reveal Overlay */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 text-white">
                    <div className="overflow-hidden">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCE8EE]">
                        {col.eyebrow}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {col.title}
                      </h3>
                      <p className="mt-1.5 max-w-[260px] translate-y-2 text-xs text-white/85 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        {col.tagline}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#DB859F] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
