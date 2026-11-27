"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HushWordmark } from "@/components/brand/HushWordmark";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 05 — The HUSH Universe
 * Pure white background editorial composition featuring the oversized pink HUSH
 * wordmark layered with floating 3D chrome and translucent pink glass sculptures
 * moving at independent scroll speeds.
 */
export function UniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-parallax-speed]").forEach((el) => {
        const speed = Number(el.dataset.parallaxSpeed ?? "0");
        gsap.to(el, {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="section-universe"
      className="relative overflow-hidden bg-white py-28 sm:py-36 lg:py-44"
    >
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Manifesto Copy */}
          <div className="relative z-20 flex flex-col items-start lg:col-span-5">
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              05 / The HUSH Universe
            </span> */}
            <h2
              id="section-universe"
              className="mt-4 font-[family-name:var(--font-syne)] text-4xl font-extrabold leading-[0.98] tracking-tight text-[#111111] sm:text-5xl"
            >
              Sculpture you carry into tomorrow.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#111111]/80 sm:text-lg">
              <p>
                We believe accessories should be more than objects. They should be
                expressions of individuality, curiosity and imagination.
              </p>
              <p>
                Inspired by the future and designed for the present, HUSH explores
                the space between fashion, sculpture and everyday functionality.
              </p>
            </div>

            <div className="mt-10">
              <MagneticPillCTA
                href="/about"
                label="More About Us"
                variant="pink"
                ariaLabel="More About Us — Explore the HUSH Story"
              />
            </div>
          </div>

          {/* Right Oversized HUSH Wordmark + Floating 3D Objects */}
          <div className="relative flex min-h-[360px] items-center justify-center sm:min-h-[440px] lg:col-span-7">
            {/* Oversized Pink HUSH Wordmark */}
            <div
              data-parallax-speed="35"
              aria-hidden="true"
              className="pointer-events-none relative z-10 w-full px-2 opacity-95"
            >
              <HushWordmark variant="pink" className="h-auto w-full" />
            </div>

            {/* Translucent pink glass spiral floating upper-left */}
            <div
              data-parallax-speed="-75"
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 left-4 z-20 h-40 w-40 sm:-top-10 sm:left-10 sm:h-52 sm:w-52"
            >
              <Image
                src="/images/objects/pink-spiral.webp"
                alt=""
                fill
                sizes="208px"
                className="object-contain"
              />
            </div>

            {/* Floating abstract chrome sculpture mid/lower-right */}
            <div
              data-parallax-speed="-100"
              aria-hidden="true"
              className="pointer-events-none absolute right-2 -bottom-8 z-20 h-40 w-40 sm:right-6 sm:-bottom-10 sm:h-56 sm:w-56"
            >
              <Image
                src="/images/objects/chrome-sculpture.webp"
                alt=""
                fill
                sizes="224px"
                className="object-contain"
              />
            </div>

            {/* Translucent pink glass bubbles accent bottom-left */}
            <div
              data-parallax-speed="55"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-[28%] z-20 h-32 w-32 sm:h-40 sm:w-40"
            >
              <Image
                src="/images/objects/pink-bubbles.webp"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
