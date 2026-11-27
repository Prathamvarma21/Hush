"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { HushWordmark } from "@/components/brand/HushWordmark";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("HUSH App Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 py-24 text-center">
      <HushWordmark variant="pink" className="h-12 w-auto" />
      <h1 className="mt-8 font-[family-name:var(--font-syne)] text-3xl font-extrabold text-[#111111] sm:text-5xl">
        Something interrupted this view.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#111111]/65">
        {error?.message || "An unexpected client error occurred while navigating."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="cursor-pointer rounded-full bg-[#DB859F] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#FCE8EE] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
