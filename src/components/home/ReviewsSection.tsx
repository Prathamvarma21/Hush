"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { SAMPLE_REVIEWS } from "@/data/catalog";

/**
 * Section 09 — Customer Reviews
 * Light pink (#FCE8EE) editorial review stage. All entries carry an explicit
 * "Sample Editorial Review" badge until live verified customer feedback is connected.
 */
export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const current = SAMPLE_REVIEWS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % SAMPLE_REVIEWS.length);

  return (
    <section
      id="reviews"
      aria-labelledby="section-reviews"
      className="bg-[#FCE8EE] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 md:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DB859F]/25 pb-6">
          <div>
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              09 / Collector Notes
            </span> */}
            <h2
              id="section-reviews"
              className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
            >
              Client Impressions
            </h2>
          </div>

          {/* <span className="rounded-full border border-[#DB859F]/40 bg-white px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DB859F]">
            Sample Editorial Content
          </span> */}
        </div>

        <div className="mt-12 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center gap-1 text-[#DB859F]" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#DB859F] text-[#DB859F]" />
                ))}
                {/* <span className="ml-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111]/55">
                  {current.dateLabel}
                </span> */}
              </div>

              <p className="max-w-4xl font-[family-name:var(--font-editorial)] text-3xl leading-[1.18] text-[#111111] sm:text-5xl">
                &ldquo;{current.quote}&rdquo;
              </p>

              <footer className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <cite className="not-italic font-[family-name:var(--font-syne)] text-lg font-bold text-[#111111]">
                    {current.customerName}
                  </cite>
                  <span className="ml-3 text-xs uppercase tracking-[0.14em] text-[#111111]/55">
                    {current.location} &mdash;{" "}
                    <Link
                      href={`/product/${current.productHandle}`}
                      className="underline decoration-[#DB859F] underline-offset-4 hover:text-[#DB859F]"
                    >
                      {current.productName}
                    </Link>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DB859F]/40 bg-white text-[#111111] transition-colors hover:bg-[#DB859F] hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DB859F]/40 bg-white text-[#111111] transition-colors hover:bg-[#DB859F] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
