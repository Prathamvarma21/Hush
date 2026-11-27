"use client";

import React, { useRef } from "react";
import Link from "next/link";

interface MagneticPillCTAProps {
  href?: string;
  onClick?: () => void;
  label: string;
  variant?: "pink" | "white" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * HUSH Signature Pill Button + Separate Circular Arrow.
 * Magnetic cursor attraction on desktop pointers; calm tactile spring on hover.
 */
export function MagneticPillCTA({
  href,
  onClick,
  label,
  variant = "pink",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticPillCTAProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = wrapRef.current;
    if (el) el.style.transform = "translate3d(0px, 0px, 0)";
  };

  const pillColors =
    variant === "white"
      ? "bg-white text-[#111111] hover:bg-[#FCE8EE]"
      : variant === "outline"
        ? "border border-[#DB859F] bg-transparent text-[#111111] hover:bg-[#DB859F] hover:text-white"
        : "bg-[#DB859F] text-white hover:bg-[#c9728d]";

  const arrowColors =
    variant === "white"
      ? "bg-white text-[#111111] group-hover:bg-[#FCE8EE]"
      : variant === "outline"
        ? "border border-[#DB859F] bg-transparent text-[#DB859F] group-hover:bg-[#DB859F] group-hover:text-white"
        : "bg-[#DB859F] text-white group-hover:bg-[#c9728d]";

  const inner = (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group inline-flex items-center gap-2 transition-transform duration-300 ease-out ${className}`}
    >
      <span
        className={`hush-pill-transition inline-flex items-center justify-center rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] ${pillColors}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`hush-pill-transition inline-flex h-11 w-11 items-center justify-center rounded-full ${arrowColors}`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel ?? label}
        className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]"
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel ?? label}
      className="inline-flex cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]"
    >
      {inner}
    </button>
  );
}
