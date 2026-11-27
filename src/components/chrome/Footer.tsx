"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { HushWordmark } from "@/components/brand/HushWordmark";

const FOOTER_LINKS_PRIMARY = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_LINKS_POLICY = [
  { label: "Shipping and returns", href: "/shipping-returns" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

const FOOTER_SOCIAL = [
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "Pinterest", href: "https://pinterest.com", external: true },
];

/**
 * Section 11 — Footer
 * Signature dusty-pink footer (#DB859F) anchored by an edge-to-edge oversized white HUSH wordmark.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#DB859F] text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-6 sm:px-10 md:px-14 md:pt-20">
        {/* Top Row: Tagline + Navigation + Back to Top */}
        <div className="grid gap-12 border-b border-white/25 pb-14 md:grid-cols-[1.3fr_1fr_1fr_auto]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              HUSH ATELIER
            </p>
            <p className="mt-3 max-w-xs font-[family-name:var(--font-syne)] text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
              Not Made to Blend In.
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/80">
              Sculptural handbags crafted at the intersection of contemporary fashion,
              reflective geometry, and everyday functionality.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
              House
            </span>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              {FOOTER_LINKS_PRIMARY.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Client Care
              </span>
              <ul className="flex flex-col gap-2.5 text-sm font-medium">
                {FOOTER_LINKS_POLICY.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Follow
              </span>
              <ul className="flex items-center gap-5 text-sm font-medium">
                {FOOTER_SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-[11px] uppercase tracking-[0.16em] text-white/75">
          <span>&copy; {new Date().getFullYear()} HUSH Atelier. Experimental Luxury Concept.</span>
          {/* <span>Demo E-Commerce Showcase — No Live Charges</span> */}
        </div>
      </div>

      {/* Full-width Huge White HUSH Wordmark */}
      <div className="w-full px-2 pt-2 pb-4 sm:px-4">
        <HushWordmark
          variant="white"
          className="w-full h-auto"
          ariaLabel="HUSH Brand Footer Wordmark"
        />
      </div>
    </footer>
  );
}
