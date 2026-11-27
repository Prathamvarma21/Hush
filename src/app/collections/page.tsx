import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/catalog";

export const metadata = {
  title: "Collections | HUSH",
  description: "Explore The Chrome Edit, Think Pink, and Beyond the Ordinary by HUSH.",
};

export default function CollectionsIndexPage() {
  return (
    <div className="bg-white pb-28 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="border-b border-[#FCE8EE] pb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            HUSH / EDITORIAL CHAPTERS
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-[#111111] sm:text-7xl">
            Our Collections
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#111111]/65">
            Each collection represents a distinct material study—from liquid silver surfaces to dusty rose calfskin and stark architectural silhouettes.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#FCE8EE]">
                <Image
                  src={col.heroImage}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 460px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DB859F]">
                    {col.eyebrow}
                  </span>
                  <h2 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-extrabold text-[#111111] group-hover:text-[#DB859F]">
                    {col.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/65">
                    {col.tagline}
                  </p>
                </div>

                <span className="mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors group-hover:bg-[#DB859F] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
