import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  COLLECTIONS,
  PRODUCTS,
  formatPrice,
  getCollectionBySlug,
} from "@/data/catalog";
import { MagneticPillCTA } from "@/components/ui/MagneticButton";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) {
    notFound();
  }

  const featuredProducts = collection.productHandles
    .map((handle) => PRODUCTS.find((p) => p.handle === handle))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherCollections = COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <div className="bg-white pb-28 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/65 transition-colors hover:text-[#DB859F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Collections</span>
        </Link>

        {/* Hero Split */}
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
              {collection.eyebrow}
            </span>
            <h1 className="mt-3 font-[family-name:var(--font-syne)] text-5xl font-extrabold leading-[0.95] tracking-tight text-[#111111] sm:text-7xl">
              {collection.title}
            </h1>
            <p className="mt-6 font-[family-name:var(--font-editorial)] text-2xl leading-snug text-[#111111] sm:text-3xl">
              {collection.tagline}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#111111]/75">
              {collection.description}
            </p>
            <p className="mt-4 max-w-xl border-l-2 border-[#DB859F] pl-4 text-sm italic text-[#111111]/65">
              {collection.editorialNote}
            </p>

            <div className="mt-10">
              <MagneticPillCTA href="/shop" label="Shop Collection" variant="pink" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[40px] bg-[#FCE8EE]">
              <Image
                src={collection.heroImage}
                alt={collection.title}
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 680px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Featured Silhouettes */}
        <div className="mt-24 border-t border-[#FCE8EE] pt-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            Curated Pieces
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
            Silhouettes in {collection.title}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.handle}`}
                className="group block pt-8"
              >
                <div className="hush-arch-frame flex h-[380px] flex-col justify-end bg-[#FCE8EE] p-7 transition-colors group-hover:bg-[#fce2ea]">
                  <div className="relative -mt-28 mb-4 h-[260px] w-full">
                    <Image
                      src={product.images.front}
                      alt={product.name}
                      fill
                      sizes="360px"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
                        {product.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#111111]/60">
                        {product.colorway}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#111111]">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Explore Next Collection */}
        <div className="mt-24 border-t border-[#FCE8EE] pt-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DB859F]">
            Continue Exploring
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherCollections.map((other) => (
              <Link
                key={other.slug}
                href={`/collections/${other.slug}`}
                className="group flex items-center justify-between rounded-3xl bg-[#FCE8EE]/60 p-7 transition-colors hover:bg-[#FCE8EE]"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DB859F]">
                    {other.eyebrow}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-bold text-[#111111]">
                    {other.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#111111] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
