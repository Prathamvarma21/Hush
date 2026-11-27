import React from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductByHandle } from "@/data/catalog";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) return { title: "Product Not Found | HUSH" };
  return {
    title: product.seoTitle,
    description: product.seoDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.handle !== product.handle);

  return (
    <ProductDetailClient
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
