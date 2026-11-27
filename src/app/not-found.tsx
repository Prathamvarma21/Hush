import React from "react";
import { HushWordmark } from "@/components/brand/HushWordmark";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 py-24 text-center">
      <HushWordmark variant="pink" className="h-12 w-auto opacity-85" />
      <span className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
        404 / ARCHIVE MISSING
      </span>
      <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#111111]/65">
        The piece or editorial chapter you are looking for has moved or is no longer in this gallery.
      </p>
      <div className="mt-8">
        <MagneticPillCTA href="/" label="Return Home" variant="pink" />
      </div>
    </div>
  );
}
