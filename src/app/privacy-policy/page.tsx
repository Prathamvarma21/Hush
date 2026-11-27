import React from "react";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export const metadata = {
  title: "Privacy Policy | HUSH",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
          LEGAL &amp; PRIVACY
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#111111] sm:text-6xl">
          Privacy Policy
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#111111]/75">
          <p>
            This HUSH concept storefront operates locally in your browser. Shopping bag items and wishlist selections are stored exclusively in your browser&apos;s local storage (`hush-atelier-store`) so your curated selection persists across refreshes.
          </p>
          <p>
            No personal or payment information entered in the demo checkout or contact forms is transmitted to external payment processors or third-party trackers.
          </p>
        </div>

        <div className="mt-12">
          <MagneticPillCTA href="/" label="Back to Home" variant="pink" />
        </div>
      </div>
    </div>
  );
}
