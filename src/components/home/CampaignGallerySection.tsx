"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CAMPAIGN_GALLERY } from "@/data/catalog";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 08 — Campaign Gallery
 * Horizontal scrolling luxury fashion editorial gallery with asymmetric image sizing
 * and oversized moving typography reading "THE FUTURE IS YOURS."
 * Uses native CSS sticky positioning instead of GSAP pin:true so React never hits
 * removeChild DOM-mismatch errors during Next.js route transitions.
 */
export function CampaignGallerySection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getScrollDist = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 112);

      gsap.to(track, {
        x: () => -getScrollDist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-labelledby="section-campaign-gallery"
      className="relative bg-white lg:h-[250vh]"
    >
      <div className="flex flex-col justify-between overflow-x-clip py-20 lg:sticky lg:top-0 lg:h-screen lg:py-24">
        {/* Top Oversized Moving Editorial Typography */}
        <div className="overflow-hidden border-b border-[#FCE8EE] pb-6">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap will-change-transform"
          >
            <h2
              id="section-campaign-gallery"
              className="font-[family-name:var(--font-syne)] text-[12vw] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#DB859F] sm:text-[9vw] lg:text-[7.5vw]"
            >
              THE FUTURE IS YOURS. &nbsp;&nbsp; THE FUTURE IS YOURS.
            </h2>
          </div>
        </div>

        {/* Horizontal Editorial Track */}
        <div className="my-auto overflow-x-auto px-6 py-10 lg:overflow-hidden lg:px-14">
          <div
            ref={trackRef}
            className="flex w-max items-center gap-8 sm:gap-12 lg:gap-16"
          >
            {CAMPAIGN_GALLERY.map((shot, idx) => {
              const widthClass =
                idx % 3 === 0
                  ? "w-[270px] sm:w-[340px] lg:w-[390px]"
                  : idx % 3 === 1
                    ? "w-[250px] sm:w-[300px] lg:w-[340px]"
                    : "w-[310px] sm:w-[410px] lg:w-[480px]";

              return (
                <Link
                  key={shot.id}
                  href={`/product/${shot.productHandle}`}
                  className={`group relative block shrink-0 ${widthClass} ${shot.offsetClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[28px] bg-[#FCE8EE] ${shot.aspectClass}`}
                  >
                    <Image
                      src={shot.image}
                      alt={`${shot.title} — ${shot.caption}`}
                      fill
                      sizes="(max-width: 768px) 320px, 480px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                        {shot.season}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-syne)] text-lg font-bold text-[#111111]">
                        {shot.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#111111]/60">
                        {shot.caption}
                      </p>
                    </div>
                    <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors group-hover:border-[#DB859F] group-hover:bg-[#DB859F] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Note */}
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#111111]/55 sm:px-14">
          <span>HUSH Editorial Campaign Archive</span>
          <span>Scroll to Explore Frames &rarr;</span>
        </div>
      </div>
    </section>
  );
}
