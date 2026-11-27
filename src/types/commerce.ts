export type CategoryTabId = "editors-choice" | "new-arrivals" | "bestsellers";

export type CollectionSlug = "the-chrome-edit" | "think-pink" | "beyond-the-ordinary";

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  colorName: string;
  colorHex: string;
  hardware: string;
  price: number;
  compareAtPrice?: number;
  availableForSale: boolean;
  inventoryCount: number;
}

export interface ProductMedia {
  front: string;
  side: string;
  editorial: string;
  detail?: string;
}

export interface ProductDimensions {
  widthCm: number;
  heightCm: number;
  depthCm: number;
  handleDropCm: number;
  weightG: number;
}

export interface Product {
  id: string;
  handle: string;
  name: string;
  subtitle: string;
  price: number;
  currency: "USD";
  colorway: string;
  collectionSlug: CollectionSlug;
  categories: CategoryTabId[];
  verifiedBadge?: string;
  badge?: string;
  shortDescription: string;
  editorialStory: string;
  materials: string[];
  craftsmanshipNotes: string[];
  dimensions: ProductDimensions;
  images: ProductMedia;
  variants: ProductVariant[];
  seoTitle: string;
  seoDescription: string;
}

export interface Collection {
  slug: CollectionSlug;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  editorialNote: string;
  heroImage: string;
  accentColor: string;
  productHandles: string[];
}

export interface CraftAnnotation {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  angleIndex: number;
  // Normalized anchor point on the bag canvas (percentage 0..100)
  anchorX: number;
  anchorY: number;
  // Callout label position (percentage 0..100)
  labelX: number;
  labelY: number;
  side: "left" | "right";
}

export interface SampleReview {
  id: string;
  customerName: string;
  location: string;
  productHandle: string;
  productName: string;
  rating: number;
  headline: string;
  quote: string;
  dateLabel: string;
  isSample: true;
}

export interface CampaignShot {
  id: string;
  title: string;
  caption: string;
  season: string;
  image: string;
  aspectClass: string;
  offsetClass: string;
  productHandle: string;
}

export interface CartItem {
  key: string; // `${productId}:${variantId}`
  productId: string;
  handle: string;
  name: string;
  colorName: string;
  colorHex: string;
  variantTitle: string;
  sku: string;
  price: number;
  image: string;
  quantity: number;
}
