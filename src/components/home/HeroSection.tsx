"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 03 — Hero: Your Choice
 * Pure white background with three distinct parallax layers:
 * 1) Enormous horizontal black typography ("your choice.") moving horizontally on scroll
 * 2) Floating liquid chrome sculpture positioned slightly upper-left behind the bag
 * 3) Foreground photorealistic blush pink Naomi handbag floating with mouse tilt
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const typoRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const chromeSpinRef = useRef<HTMLDivElement>(null);
  const bagWrapRef = useRef<HTMLDivElement>(null);
  const bagMouseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Layer 1: Horizontal typography drift linked to scroll
      if (typoRef.current) {
        gsap.to(typoRef.current, {
          xPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      // Layer 2: Floating chrome sculpture independent vertical parallax + continuous slow in-place rotation
      if (chromeRef.current) {
        gsap.to(chromeRef.current, {
          y: -90,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }

      if (chromeSpinRef.current) {
        gsap.to(chromeSpinRef.current, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      }

      // Layer 3: Gentle perpetual float on the foreground Naomi handbag
      if (bagWrapRef.current) {
        gsap.to(bagWrapRef.current, {
          y: -14,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(bagWrapRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => {
      if (bagMouseRef.current) gsap.killTweensOf(bagMouseRef.current);
      if (chromeRef.current) gsap.killTweensOf(chromeRef.current);
      if (chromeSpinRef.current) gsap.killTweensOf(chromeSpinRef.current);
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (bagMouseRef.current) {
      gsap.to(bagMouseRef.current, {
        rotateY: nx * 12,
        rotateX: -ny * 10,
        x: nx * 16,
        y: ny * 12,
        duration: 0.75,
        ease: "power3.out",
      });
    }

    if (chromeRef.current) {
      gsap.to(chromeRef.current, {
        x: -nx * 28,
        duration: 0.9,
        ease: "power3.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (bagMouseRef.current) {
      gsap.to(bagMouseRef.current, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
      });
    }
    if (chromeRef.current) {
      gsap.to(chromeRef.current, {
        x: 0,
        duration: 0.85,
        ease: "power3.out",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[calc(100svh-84px)] flex-col justify-between overflow-hidden bg-white px-6 pt-4 pb-10 sm:px-10 md:px-14 md:pb-14"
      aria-label="HUSH Hero Showcase"
    >
      {/* Center 3-Layer Depth Composition */}
      <div className="relative flex flex-1 items-center justify-center py-8 sm:py-12">
        {/* Layer 1: Enormous Background Typography */}
        <div
          ref={typoRef}
          aria-hidden="true"
          className="pointer-events-none relative z-0 flex w-full select-none items-center justify-center whitespace-nowrap"
        >
          <span className="font-[family-name:var(--font-syne)] text-[19vw] font-extrabold leading-[0.86] tracking-[-0.05em] text-[#111111] sm:text-[17vw] lg:text-[15.5vw]">
            your choice.
          </span>
        </div>

        {/* Accessible Primary Heading */}
        <h1 className="sr-only">
          HUSH — Your Choice. Not Made to Blend In. Futuristic Luxury Designer Handbags.
        </h1>

        {/* Layer 2: Floating Liquid Chrome Sculpture behind upper-left */}
        <div
          ref={chromeRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-[4%] z-10 h-44 w-44 sm:top-4 sm:left-[12%] sm:h-64 sm:w-64 lg:left-[18%] lg:h-80 lg:w-80"
        >
          <div ref={chromeSpinRef} className="relative h-full w-full will-change-transform">
            <Image
              src="/images/objects/chrome-sculpture.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 176px, 320px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Layer 3: Foreground Blush Pink Handbag (Pure transparent PNG/WebP, zero backing box) */}
        <div
          ref={bagWrapRef}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          style={{ perspective: "1100px" }}
        >
          <div
            ref={bagMouseRef}
            className="pointer-events-auto relative h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Link
              href="/product/naomi"
              aria-label="Explore Naomi Blush Pink Handbag"
              className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]"
            >
              <Image
                src="/images/products/naomi-front.webp"
                alt="Naomi — Blush Pink futuristic sculptural leather bowling handbag"
                fill
                priority
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 420px, 520px"
                className="object-contain"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Asymmetric Two-Column Editorial Footer */}
      <div className="relative z-30 mx-auto grid w-full max-w-[1360px] items-end gap-8 pt-4 md:grid-cols-12">
        {/* Left: About us / What we do */}
        <div className="flex flex-col gap-1.5 md:col-span-5">
          <Link
            href="/about"
            className="w-fit text-xs font-medium uppercase tracking-[0.18em] text-[#111111] transition-colors hover:text-[#DB859F]"
          >
            About us
          </Link>
          {/* <Link
            href="/about#craft"
            className="w-fit text-xs font-medium uppercase tracking-[0.18em] text-[#111111]/60 transition-colors hover:text-[#DB859F]"
          >
            What we do
          </Link> */}
        </div>

        {/* Right: Statement + Pink Pill Learn More + Separate Circular Arrow */}
        <div className="flex flex-col items-start gap-6 md:col-span-7 md:items-end md:text-right">
          <p className="max-w-lg font-[family-name:var(--font-sans)] text-lg font-medium leading-snug tracking-tight text-[#111111] sm:text-xl md:text-2xl">
            Designed for individuality. Created for a future that refuses to look ordinary.
          </p>
          <MagneticPillCTA
            href="/shop"
            label="Learn More"
            variant="pink"
            ariaLabel="Learn More — Explore HUSH Handbags"
          />
        </div>
      </div>
    </section>
  );
}
