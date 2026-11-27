"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRAFT_ANNOTATIONS, NAOMI_SEQUENCE_IMAGES } from "@/data/catalog";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const ANGLE_LABELS = [
  "01 / Full Front Architecture",
  "02 / Sculptural Handle & Gusset Study",
  "03 / Macro Stitching & Hardware",
];

/**
 * Section 07 — The Art of the Bag
 * Soft blush (#FCE8EE) storytelling stage featuring Naomi centered with fine
 * architectural SVG annotation lines and scroll-synchronized multi-angle transitions.
 */
export function ArtOfBagSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(CRAFT_ANNOTATIONS[0].id);
  const [angleIndex, setAngleIndex] = useState(0);

  const activeNote =
    CRAFT_ANNOTATIONS.find((a) => a.id === activeId) ?? CRAFT_ANNOTATIONS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let alive = true;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 35%",
        end: "bottom 65%",
        scrub: true,
        onUpdate: (self) => {
          if (!alive) return;
          const idx = Math.min(
            CRAFT_ANNOTATIONS.length - 1,
            Math.floor(self.progress * CRAFT_ANNOTATIONS.length)
          );
          const item = CRAFT_ANNOTATIONS[idx];
          if (item) {
            setActiveId(item.id);
            setAngleIndex(item.angleIndex);
          }
        },
      });
    }, sectionRef);

    return () => {
      alive = false;
      ctx.revert();
    };
  }, []);

  const handleSelectAnnotation = (id: string, targetAngle: number) => {
    setActiveId(id);
    setAngleIndex(targetAngle);
  };

  return (
    <section
      ref={sectionRef}
      id="craft"
      aria-labelledby="section-art-of-bag"
      className="relative overflow-hidden bg-[#FCE8EE] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              07 / Anatomy of Craft
            </span> */}
            <h2
              id="section-art-of-bag"
              className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl"
            >
              The Art of the Bag
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {ANGLE_LABELS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setAngleIndex(idx)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  angleIndex === idx
                    ? "bg-[#DB859F] text-white"
                    : "bg-white/80 text-[#111111]/70 hover:bg-white hover:text-[#111111]"
                }`}
              >
                Angle 0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="relative mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Desktop Left/Center/Right Callout Stage */}
          <div className="relative flex min-h-[440px] items-center justify-center sm:min-h-[560px] lg:col-span-8">
            {/* Hairline SVG Annotation Connectors (Desktop) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
            >
              {CRAFT_ANNOTATIONS.map((note) => {
                const isActive = note.id === activeId;
                return (
                  <g key={note.id}>
                    <line
                      x1={note.anchorX}
                      y1={note.anchorY}
                      x2={note.labelX}
                      y2={note.labelY}
                      stroke={isActive ? "#111111" : "#DB859F"}
                      strokeWidth={isActive ? "0.28" : "0.18"}
                      strokeDasharray={isActive ? undefined : "0.7 0.7"}
                      opacity={isActive ? 0.9 : 0.55}
                    />
                    <circle
                      cx={note.anchorX}
                      cy={note.anchorY}
                      r={isActive ? "1.1" : "0.7"}
                      fill={isActive ? "#111111" : "#DB859F"}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Centered Multi-Angle Handbag Image Sequence */}
            <div className="relative z-0 h-[330px] w-[330px] sm:h-[450px] sm:w-[450px] lg:h-[500px] lg:w-[500px]">
              {NAOMI_SEQUENCE_IMAGES.map((src, idx) => (
                <div
                  key={src}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    angleIndex === idx
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-95 opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Naomi — ${ANGLE_LABELS[idx]}`}
                    fill
                    sizes="(max-width: 768px) 330px, 500px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Interactive Annotation Buttons Positioned Around Bag on Desktop */}
            <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
              {CRAFT_ANNOTATIONS.map((note) => {
                const isActive = note.id === activeId;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => handleSelectAnnotation(note.id, note.angleIndex)}
                    style={{
                      left: `${note.labelX}%`,
                      top: `${note.labelY}%`,
                    }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-white text-[#111111] hover:bg-[#DB859F] hover:text-white"
                    }`}
                  >
                    {note.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Craft Detail Inspector Panel */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            {/* Mobile/Tablet Pills */}
            <div className="flex flex-wrap gap-2 md:hidden">
              {CRAFT_ANNOTATIONS.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => handleSelectAnnotation(note.id, note.angleIndex)}
                  className={`rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    activeId === note.id
                      ? "bg-[#111111] text-white"
                      : "bg-white text-[#111111]"
                  }`}
                >
                  {note.title}
                </button>
              ))}
            </div>

            <div className="border-t border-[#DB859F]/35 pt-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                {ANGLE_LABELS[angleIndex]}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-[#111111]">
                {activeNote.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/55">
                {activeNote.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#111111]/80">
                {activeNote.detail}
              </p>
            </div>

            <div className="border-t border-[#DB859F]/35 pt-6">
              <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[#111111]/60">
                Featured Silhouette: Naomi — Blush Pink ($235)
              </p>
              <MagneticPillCTA
                href="/product/naomi"
                label="Inspect Naomi"
                variant="pink"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
