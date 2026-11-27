"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 10 — Newsletter
 * Pure white canvas with oversized pink headline "LET'S KEEP IN TOUCH.", minimal
 * email input + circular submit arrow, and floating chrome heart + blush pink Naomi handbag.
 */
export function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-nl-heart]", {
        y: -16,
        rotation: 8,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to("[data-nl-bag]", {
        y: 14,
        rotation: -5,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@") || !cleaned.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="section-newsletter"
      className="relative overflow-hidden bg-white py-28 sm:py-36 lg:py-44"
    >
      <div className="relative mx-auto max-w-[1360px] px-6 sm:px-10 md:px-14">
        {/* Floating Chrome Heart (Upper Right) */}
        <div
          data-nl-heart
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-4 z-10 h-32 w-32 sm:right-12 sm:h-48 sm:w-48 lg:h-56 lg:w-56"
        >
          <Image
            src="/images/objects/chrome-heart.webp"
            alt=""
            fill
            sizes="224px"
            className="object-contain"
          />
        </div>

        {/* Floating Small Pink Handbag (Lower Left / Right balanced) */}
        <div
          data-nl-bag
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 left-2 z-10 hidden h-36 w-36 sm:block lg:left-8 lg:h-48 lg:w-48"
        >
          <Image
            src="/images/products/naomi-front.webp"
            alt=""
            fill
            sizes="192px"
            className="object-contain"
          />
        </div>

        {/* Centered Editorial Headline + Form */}
        <div className="relative z-20 mx-auto max-w-4xl text-center">
          {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/55">
            10 / Private Atelier Dispatches
          </span> */}

          <h2
            id="section-newsletter"
            className="mt-5 font-[family-name:var(--font-syne)] text-5xl font-extrabold leading-[0.9] tracking-[-0.04em] text-[#DB859F] sm:text-7xl lg:text-8xl"
          >
            LET&apos;S KEEP IN TOUCH.
          </h2>

          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-[#111111]/65 sm:text-base">
            Early access to sculptural editions, archival chrome studies, and private HUSH exhibitions.
          </p>

          {submitted ? (
            <div className="mx-auto mt-10 inline-flex items-center gap-3 rounded-full border border-[#DB859F] bg-[#FCE8EE] px-7 py-4 text-sm font-medium text-[#111111]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#DB859F] text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>
                You&apos;re on the HUSH Atelier list ({email}).
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-10 max-w-lg"
            >
              <div className="flex items-center gap-3 border-b-2 border-[#111111] pb-3 transition-colors focus-within:border-[#DB859F]">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-transparent text-base font-medium text-[#111111] placeholder:text-[#111111]/35 focus:outline-none sm:text-lg"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to HUSH newsletter"
                  className="group inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#DB859F] text-white transition-transform duration-300 hover:scale-105 hover:bg-[#c9728d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB859F]"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-3 text-left text-xs font-medium text-[#DB859F]">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
