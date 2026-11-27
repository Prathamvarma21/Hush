"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { HushWordmark } from "@/components/brand/HushWordmark";
import { useHushStore } from "@/store/useStore";

let hasPlayedOpening = false;

/**
 * Section 01 — Opening Preloader
 * Minimal pure white loading screen with a large pink HUSH wordmark centered and
 * a liquid chrome sculpture rotating smoothly behind the logo.
 * Reveals the homepage via an outward-expanding circular iris mask in ~1.65s.
 */
export function Preloader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [visible, setVisible] = useState(isHome && !hasPlayedOpening);
  const [expanding, setExpanding] = useState(false);
  const setPreloaderFinished = useHushStore((s) => s.setPreloaderFinished);

  useEffect(() => {
    if (!isHome || hasPlayedOpening) {
      setVisible(false);
      setPreloaderFinished(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      hasPlayedOpening = true;
      setVisible(false);
      setPreloaderFinished(true);
      return;
    }

    setVisible(true);
    setExpanding(false);

    const expandTimer = window.setTimeout(() => {
      setExpanding(true);
    }, 900);

    const hideTimer = window.setTimeout(() => {
      hasPlayedOpening = true;
      setVisible(false);
      setPreloaderFinished(true);
    }, 1650);

    return () => {
      window.clearTimeout(expandTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isHome, setPreloaderFinished]);

  if (!isHome) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hush-preloader"
          aria-hidden="true"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
        >
          {/* Fullscreen pure white backdrop with outward expanding circular aperture mask */}
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <mask id="hush-preloader-iris">
                <rect width="100%" height="100%" fill="white" />
                <motion.circle
                  cx="50%"
                  cy="50%"
                  fill="black"
                  initial={{ r: "0%" }}
                  animate={{ r: expanding ? "125%" : "0%" }}
                  transition={{
                    duration: 0.72,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                />
              </mask>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="#FFFFFF"
              mask="url(#hush-preloader-iris)"
            />
          </svg>

          {/* Center Composition: Rotating Chrome Object behind Large Pink HUSH Logo */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={
              expanding
                ? { opacity: 0, scale: 1.12 }
                : { opacity: 1, scale: 1 }
            }
            transition={{
              duration: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Rotating liquid chrome sculpture behind the HUSH wordmark */}
            <motion.div
              initial={{ rotate: -18, scale: 0.9 }}
              animate={{ rotate: 160, scale: 1.05 }}
              transition={{
                duration: 1.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative h-56 w-56 sm:h-72 sm:w-72"
            >
              <Image
                src="/images/objects/chrome-sculpture.webp"
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 224px, 288px"
                className="object-contain opacity-95"
              />
            </motion.div>

            {/* Centered Large Pink HUSH Wordmark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <HushWordmark
                variant="pink"
                className="h-16 w-auto sm:h-24"
              />
            </motion.div>
          </motion.div>

          <span className="sr-only">Loading HUSH Atelier</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
