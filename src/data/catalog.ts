import {
  CampaignShot,
  CategoryTabId,
  Collection,
  CraftAnnotation,
  Product,
  SampleReview,
} from "@/types/commerce";

export const BRAND = {
  name: "HUSH",
  tagline: "Not Made to Blend In.",
  colors: {
    primary: "#DB859F",
    secondary: "#F2B4C6",
    lightPink: "#FCE8EE",
    background: "#FFFFFF",
    chromeSilver: "#BFC1C5",
    text: "#111111",
  },
} as const;

export const PRODUCTS: Product[] = [
  {
    id: "gid://hush/Product/sabrina",
    handle: "sabrina",
    name: "Sabrina",
    subtitle: "Sculptural Liquid Bowling Bag",
    price: 220,
    currency: "USD",
    colorway: "Liquid Chrome",
    collectionSlug: "the-chrome-edit",
    categories: ["new-arrivals", "editors-choice", "bestsellers"],
    verifiedBadge: "Verified Atelier Edition",
    badge: "New Drop",
    shortDescription:
      "Architectural bowling silhouette cast in mirror-polished liquid chrome calfskin with twin sculpted handles.",
    editorialStory:
      "Sabrina distorts ambient light across curved metallic leather panels. Engineered with structured internal piping so its fluid silhouette never collapses, it balances sculptural impact with effortless daily volume.",
    materials: [
      "100% Italian mirror-foil calfskin leather",
      "Custom CNC-milled solid zinc alloy hardware",
      "Soft blush-suede bonded interior lining",
      "Reinforced twin tubular top handles",
    ],
    craftsmanshipNotes: [
      "38 hand-skived curved leather panels",
      "Tonal silver high-tensile edge stitching",
      "Concealed magnetic top gusset with zip security",
    ],
    dimensions: {
      widthCm: 29,
      heightCm: 19,
      depthCm: 12.5,
      handleDropCm: 11,
      weightG: 540,
    },
    images: {
      front: "/images/products/sabrina-front.webp",
      side: "/images/products/sabrina-side.webp",
      editorial: "/images/products/sabrina-editorial.webp",
    },
    variants: [
      {
        id: "sabrina-liquid-chrome",
        sku: "HUSH-SAB-01",
        title: "Liquid Chrome / Mirror Silver",
        colorName: "Liquid Chrome",
        colorHex: "#BFC1C5",
        hardware: "Polished Silver",
        price: 220,
        availableForSale: true,
        inventoryCount: 14,
      },
      {
        id: "sabrina-brushed-pewter",
        sku: "HUSH-SAB-02",
        title: "Liquid Chrome / Brushed Atelier Hardware",
        colorName: "Brushed Chrome",
        colorHex: "#9DA2AA",
        hardware: "Brushed Palladium",
        price: 230,
        availableForSale: true,
        inventoryCount: 6,
      },
    ],
    seoTitle: "Sabrina Liquid Chrome Handbag | HUSH",
    seoDescription:
      "Sculptural bowling handbag in mirror-finished liquid chrome leather. Designed by HUSH.",
  },
  {
    id: "gid://hush/Product/brielle",
    handle: "brielle",
    name: "Brielle",
    subtitle: "Elongated Architectural Bag",
    price: 200,
    currency: "USD",
    colorway: "Pearl White",
    collectionSlug: "beyond-the-ordinary",
    categories: ["new-arrivals", "bestsellers", "editors-choice"],
    verifiedBadge: "Verified Atelier Edition",
    shortDescription:
      "Layered geometric leather panels in matte pearl-white ivory with flowing seams and double sculptural handles.",
    editorialStory:
      "Brielle studies pure white geometry under soft daylight. Its elongated body traces sweeping concentric seams across velvety ivory calfskin, creating quiet tension between architectural order and organic curves.",
    materials: [
      "100% full-grain matte pearl-white calfskin",
      "Brushed palladium D-rings and custom zipper pull",
      "Featherlight quilted blush micro-suede lining",
      "Hand-painted ivory edge resin",
    ],
    craftsmanshipNotes: [
      "Triple-layered overlapping crescent gussets",
      "Ultra-fine 9-stitches-per-inch ivory threading",
      "Protective architectural base contours",
    ],
    dimensions: {
      widthCm: 32,
      heightCm: 17,
      depthCm: 11,
      handleDropCm: 13,
      weightG: 490,
    },
    images: {
      front: "/images/products/brielle-front.webp",
      side: "/images/products/brielle-side.webp",
      editorial: "/images/products/brielle-editorial.webp",
    },
    variants: [
      {
        id: "brielle-pearl-white",
        sku: "HUSH-BRI-01",
        title: "Pearl White / Brushed Silver",
        colorName: "Pearl White",
        colorHex: "#F4F2F0",
        hardware: "Brushed Silver",
        price: 200,
        availableForSale: true,
        inventoryCount: 19,
      },
      {
        id: "brielle-chalk-blush",
        sku: "HUSH-BRI-02",
        title: "Pearl White / Blush Interior Edition",
        colorName: "Ivory & Blush",
        colorHex: "#FCE8EE",
        hardware: "Polished Chrome",
        price: 200,
        availableForSale: true,
        inventoryCount: 8,
      },
    ],
    seoTitle: "Brielle Pearl White Handbag | HUSH",
    seoDescription:
      "Elongated architectural luxury handbag in matte pearl-white calfskin by HUSH.",
  },
  {
    id: "gid://hush/Product/naomi",
    handle: "naomi",
    name: "Naomi",
    subtitle: "Signature Sculptural Bowling Bag",
    price: 235,
    currency: "USD",
    colorway: "Blush Pink",
    collectionSlug: "think-pink",
    categories: ["editors-choice", "new-arrivals", "bestsellers"],
    verifiedBadge: "Verified Icon",
    badge: "Iconic Silhouette",
    shortDescription:
      "The quintessential HUSH silhouette: blush pink sculpted leather panels, softly padded bolsters, and brushed silver hardware.",
    editorialStory:
      "Naomi is the heart of HUSH—unmistakably feminine yet unapologetically futuristic. Softly padded architectural bolsters embrace curved top handles, bringing Y2K sculptural nostalgia into tactile contemporary luxury.",
    materials: [
      "100% supple blush-pink aniline calfskin",
      "Memory-foam padded side bolsters",
      "Brushed silver bespoke HUSH clasp & feet",
      "Interior card slot, mirror pocket, and key leash",
    ],
    craftsmanshipNotes: [
      "Precision tonal stitching along curved ribs",
      "Ergonomic rolled handles shaped over timber lasts",
      "Signature embossed serial plate inside",
    ],
    dimensions: {
      widthCm: 28,
      heightCm: 20,
      depthCm: 13,
      handleDropCm: 11.5,
      weightG: 520,
    },
    images: {
      front: "/images/products/naomi-front.webp",
      side: "/images/products/naomi-side.webp",
      editorial: "/images/products/naomi-editorial.webp",
      detail: "/images/products/naomi-detail.webp",
    },
    variants: [
      {
        id: "naomi-blush-pink",
        sku: "HUSH-NAO-01",
        title: "Blush Pink / Brushed Silver",
        colorName: "Blush Pink",
        colorHex: "#F2B4C6",
        hardware: "Brushed Silver",
        price: 235,
        availableForSale: true,
        inventoryCount: 22,
      },
      {
        id: "naomi-dusty-rose",
        sku: "HUSH-NAO-02",
        title: "Dusty Rose / Mirror Chrome",
        colorName: "Dusty Rose",
        colorHex: "#DB859F",
        hardware: "Mirror Chrome",
        price: 245,
        availableForSale: true,
        inventoryCount: 9,
      },
    ],
    seoTitle: "Naomi Blush Pink Handbag | HUSH",
    seoDescription:
      "Signature blush pink futuristic bowling bag with sculptural panels and brushed silver hardware.",
  },
  {
    id: "gid://hush/Product/celeste",
    handle: "celeste",
    name: "Celeste",
    subtitle: "Asymmetric Crescent Shoulder Bag",
    price: 260,
    currency: "USD",
    colorway: "Rose Metallic",
    collectionSlug: "think-pink",
    categories: ["editors-choice", "new-arrivals", "bestsellers"],
    verifiedBadge: "Verified Atelier Edition",
    badge: "Limited Finish",
    shortDescription:
      "Fluid crescent shoulder sculpture in luminous rose metallic leather with integrated ergonomic arch handle.",
    editorialStory:
      "Born from studies of liquid geometry, Celeste wraps seamlessly under the arm in a continuous rose-metallic sweep. Its asymmetric body catches dusty pink and silver reflections with every movement.",
    materials: [
      "Rose-metallic glazed Italian lambskin",
      "Integrated sculpted shoulder arch",
      "Precision magnetic silver clasp",
      "Lustrous rose satin-twill interior",
    ],
    craftsmanshipNotes: [
      "Seamless single-curve outer shell construction",
      "Concealed articulated strap reinforcement",
      "Laser-calibrated symmetry along asymmetric curves",
    ],
    dimensions: {
      widthCm: 30,
      heightCm: 22,
      depthCm: 9.5,
      handleDropCm: 21,
      weightG: 430,
    },
    images: {
      front: "/images/products/celeste-front.webp",
      side: "/images/products/celeste-side.webp",
      editorial: "/images/products/celeste-editorial.webp",
    },
    variants: [
      {
        id: "celeste-rose-metallic",
        sku: "HUSH-CEL-01",
        title: "Rose Metallic / Silver Clasp",
        colorName: "Rose Metallic",
        colorHex: "#DB859F",
        hardware: "Polished Silver",
        price: 260,
        availableForSale: true,
        inventoryCount: 11,
      },
      {
        id: "celeste-blush-chrome",
        sku: "HUSH-CEL-02",
        title: "Rose Iridescent / Chrome Hardware",
        colorName: "Rose Iridescent",
        colorHex: "#E8A2B8",
        hardware: "Liquid Chrome",
        price: 260,
        availableForSale: true,
        inventoryCount: 5,
      },
    ],
    seoTitle: "Celeste Rose Metallic Crescent Bag | HUSH",
    seoDescription:
      "Asymmetric crescent shoulder handbag in rose metallic leather by HUSH.",
  },
  {
    id: "gid://hush/Product/nova",
    handle: "nova",
    name: "Nova",
    subtitle: "Compact Glossy Evening Silhouette",
    price: 245,
    currency: "USD",
    colorway: "Midnight Black",
    collectionSlug: "beyond-the-ordinary",
    categories: ["bestsellers", "editors-choice", "new-arrivals"],
    verifiedBadge: "Verified Atelier Edition",
    badge: "Evening Icon",
    shortDescription:
      "Glossy midnight black patent leather mini bag crowned with a sculptural polished chrome architectural handle.",
    editorialStory:
      "Nova brings dramatic monochrome contrast to the HUSH universe. High-shine obsidian patent leather swells into exaggerated rounded contours, suspended beneath a cold mirror-chrome bridge handle.",
    materials: [
      "Mirror-gloss midnight black patent calfskin",
      "Sculpted solid polished chrome bridge handle",
      "Detachable slim silver crossbody chain included",
      "Blush pink leather interior pocket contrast",
    ],
    craftsmanshipNotes: [
      "High-curvature patent molding without creasing",
      "Hand-polished chrome top arch",
      "Balanced compact footprint fits Pro Max phones & essentials",
    ],
    dimensions: {
      widthCm: 21,
      heightCm: 15,
      depthCm: 10,
      handleDropCm: 9.5,
      weightG: 460,
    },
    images: {
      front: "/images/products/nova-front.webp",
      side: "/images/products/nova-side.webp",
      editorial: "/images/products/nova-editorial.webp",
    },
    variants: [
      {
        id: "nova-midnight-black",
        sku: "HUSH-NOV-01",
        title: "Midnight Black / Polished Chrome",
        colorName: "Midnight Black",
        colorHex: "#111111",
        hardware: "Mirror Chrome",
        price: 245,
        availableForSale: true,
        inventoryCount: 16,
      },
      {
        id: "nova-obsidian-blush",
        sku: "HUSH-NOV-02",
        title: "Midnight Black / Blush Lining Edition",
        colorName: "Black & Blush",
        colorHex: "#241B1F",
        hardware: "Mirror Chrome",
        price: 245,
        availableForSale: true,
        inventoryCount: 7,
      },
    ],
    seoTitle: "Nova Midnight Black Mini Handbag | HUSH",
    seoDescription:
      "Compact luxury evening handbag in glossy midnight black patent leather with silver chrome handle.",
  },
];

export const TAB_PRODUCT_ORDER: Record<CategoryTabId, string[]> = {
  "editors-choice": ["naomi", "celeste", "sabrina", "brielle", "nova"],
  "new-arrivals": ["sabrina", "brielle", "naomi", "celeste", "nova"],
  bestsellers: ["nova", "naomi", "brielle", "sabrina", "celeste"],
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "the-chrome-edit",
    title: "The Chrome Edit",
    eyebrow: "01 / METALLIC FUTURISM",
    tagline: "Molten reflections engineered for daylight.",
    description:
      "Mirror-finished calfskin and solid polished silver hardware shaped into architectural silhouettes that capture every reflection in the room.",
    editorialNote:
      "Inspired by liquid mercury, brushed space-age aluminum, and early-2000s industrial optimism.",
    heroImage: "/images/campaign/collection-chrome-edit.png",
    accentColor: "#BFC1C5",
    productHandles: ["sabrina", "nova"],
  },
  {
    slug: "think-pink",
    title: "Think Pink",
    eyebrow: "02 / SIGNATURE ROSE",
    tagline: "Soft power cast in blush and rose metallic.",
    description:
      "Our house hues—dusty rose, blush leather, and iridescent metallic pink—sculpted into padded forms that balance tenderness with bold silhouette.",
    editorialNote:
      "A study in modern femininity where tactile softness meets uncompromising structure.",
    heroImage: "/images/campaign/collection-think-pink.png",
    accentColor: "#DB859F",
    productHandles: ["naomi", "celeste"],
  },
  {
    slug: "beyond-the-ordinary",
    title: "Beyond the Ordinary",
    eyebrow: "03 / SCULPTURAL CONTRAST",
    tagline: "Pure pearl white and midnight patent geometry.",
    description:
      "Stark tonal contrasts pairing velvety ivory architectural pleats with high-gloss evening silhouettes designed to stand alone in any space.",
    editorialNote:
      "Form-first leathercraft built for collectors of wearable sculpture.",
    heroImage: "/images/campaign/collection-beyond-ordinary.png",
    accentColor: "#111111",
    productHandles: ["brielle", "nova", "sabrina"],
  },
];

export const NAOMI_SEQUENCE_IMAGES = [
  "/images/products/naomi-front.webp",
  "/images/products/naomi-side.webp",
  "/images/products/naomi-detail.webp",
];

export const CRAFT_ANNOTATIONS: CraftAnnotation[] = [
  {
    id: "sculptural-silhouette",
    title: "Sculptural silhouette",
    subtitle: "38-Panel Architectural Form",
    detail:
      "Curved bowling geometry reinforced with concealed memory-core ribbing so the silhouette stays crisp whether empty or full.",
    angleIndex: 0,
    anchorX: 34,
    anchorY: 50,
    labelX: 10,
    labelY: 26,
    side: "left",
  },
  {
    id: "structured-handles",
    title: "Structured handles",
    subtitle: "Hand-Lasted Tubular Arch",
    detail:
      "Twin rolled leather handles formed over custom beechwood molds for balanced weight distribution and sculptural poise.",
    angleIndex: 0,
    anchorX: 55,
    anchorY: 22,
    labelX: 74,
    labelY: 18,
    side: "right",
  },
  {
    id: "precision-stitching",
    title: "Precision stitching",
    subtitle: "Tonal High-Tensile Thread",
    detail:
      "Nine stitches per inch of wax-coated blush thread trace every curved bolster seam with immaculate tension.",
    angleIndex: 1,
    anchorX: 64,
    anchorY: 58,
    labelX: 76,
    labelY: 49,
    side: "right",
  },
  {
    id: "signature-hardware",
    title: "Signature hardware",
    subtitle: "Brushed Zinc-Alloy Castings",
    detail:
      "Custom rounded D-rings, dual zippers, and protective base studs finished in micro-brushed silver chrome.",
    angleIndex: 1,
    anchorX: 36,
    anchorY: 66,
    labelX: 9,
    labelY: 68,
    side: "left",
  },
  {
    id: "functional-interior",
    title: "Functional interior",
    subtitle: "Bonded Micro-Suede Chambers",
    detail:
      "Wide-opening twin gusset reveals an organized blush micro-suede compartment with vanity mirror pocket and key clasp.",
    angleIndex: 2,
    anchorX: 52,
    anchorY: 46,
    labelX: 75,
    labelY: 75,
    side: "right",
  },
];

export const CAMPAIGN_GALLERY: CampaignShot[] = [
  {
    id: "camp-01",
    title: "Atrium Study I",
    caption: "Naomi in Blush Pink — Minimalist Pink Architecture",
    season: "AW / FUTURE CHAPTER",
    image: "/images/campaign/campaign-01.png",
    aspectClass: "aspect-[4/5]",
    offsetClass: "translate-y-0",
    productHandle: "naomi",
  },
  {
    id: "camp-02",
    title: "Mercury Reflection",
    caption: "Sabrina & Celeste on Mirror-Polished Chrome",
    season: "THE CHROME EDIT",
    image: "/images/campaign/campaign-02.png",
    aspectClass: "aspect-[3/4]",
    offsetClass: "md:translate-y-14",
    productHandle: "sabrina",
  },
  {
    id: "camp-03",
    title: "Monolith Corridor",
    caption: "Architectural Stride — Think Pink Campaign",
    season: "SS / EDITORIAL FILM",
    image: "/images/campaign/campaign-03.png",
    aspectClass: "aspect-[4/3]",
    offsetClass: "md:-translate-y-6",
    productHandle: "celeste",
  },
  {
    id: "camp-04",
    title: "Refraction Study",
    caption: "Brielle in Pearl White with Translucent Pink Glass",
    season: "BEYOND THE ORDINARY",
    image: "/images/campaign/campaign-04.png",
    aspectClass: "aspect-[4/5]",
    offsetClass: "md:translate-y-10",
    productHandle: "brielle",
  },
  {
    id: "camp-05",
    title: "Obsidian Mirror",
    caption: "Nova Midnight Patent & Chrome Arch Handle",
    season: "EVENING ARCHIVE",
    image: "/images/campaign/campaign-05.png",
    aspectClass: "aspect-square",
    offsetClass: "md:-translate-y-8",
    productHandle: "nova",
  },
  {
    id: "camp-06",
    title: "Suspended Form",
    caption: "Travertine Curves & Floating Chrome Objects",
    season: "ATELIER EXHIBITION",
    image: "/images/campaign/campaign-06.png",
    aspectClass: "aspect-[4/3]",
    offsetClass: "md:translate-y-4",
    productHandle: "naomi",
  },
];

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: "rev-01",
    customerName: "Camille Laurent",
    location: "Paris",
    productHandle: "naomi",
    productName: "Naomi — Blush Pink",
    rating: 5,
    headline: "Sculptural yet genuinely practical.",
    quote:
      "The leather feels extraordinarily supple while holding its curved silhouette all day. Every detail from the tonal stitching to the brushed silver clasp feels thoughtfully engineered.",
    dateLabel: "Sample Editorial Review",
    isSample: true,
  },
  {
    id: "rev-02",
    customerName: "Sora Takahashi",
    location: "Tokyo",
    productHandle: "sabrina",
    productName: "Sabrina — Liquid Chrome",
    rating: 5,
    headline: "Like carrying a piece of contemporary art.",
    quote:
      "Sabrina catches gallery lighting like genuine polished metal without feeling rigid. It elevates monochrome outfits immediately and comfortably fits everything I carry.",
    dateLabel: "Sample Editorial Review",
    isSample: true,
  },
  {
    id: "rev-03",
    customerName: "Elena Moretti",
    location: "Milan",
    productHandle: "celeste",
    productName: "Celeste — Rose Metallic",
    rating: 5,
    headline: "The rose metallic tone is unreal in person.",
    quote:
      "Not too glossy, never plastic—just a luminous dusty-pink metallic sheen that shifts from silver to blush as you walk. My most-complimented silhouette this season.",
    dateLabel: "Sample Editorial Review",
    isSample: true,
  },
  {
    id: "rev-04",
    customerName: "Maya Alverez",
    location: "New York",
    productHandle: "brielle",
    productName: "Brielle — Pearl White",
    rating: 5,
    headline: "Immaculate lines and featherlight weight.",
    quote:
      "The matte pearl ivory finish looks crisp and architectural, and the elongated handles glide right over tailored coats. Clean luxury without loud logos.",
    dateLabel: "Sample Editorial Review",
    isSample: true,
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductsByCollection(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.collectionSlug === slug);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
