import { strapi } from "@strapi/client";
import { unstable_cache } from "next/cache";
import { CategoryId, PRODUCTS, Product } from "@/data/catalog";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

export interface StrapiMedia {
  id?: number;
  documentId?: string;
  url?: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
}

export interface StrapiProduct {
  id: number | string;
  documentId?: string;
  name_en: string;
  name_kn?: string | null;
  slug: string;
  category: Exclude<CategoryId, "all">;
  subtitle_en?: string | null;
  subtitle_kn?: string | null;
  price: number | string;
  unit_en: string;
  unit_kn?: string | null;
  specs_en?: string[] | null;
  specs_kn?: string[] | null;
  badge_en?: string | null;
  badge_kn?: string | null;
  image?: StrapiMedia | null;
  inStock?: boolean | null;
}

type StrapiClientInstance = ReturnType<typeof strapi>;

let strapiClientSingleton: StrapiClientInstance | null = null;

function getStrapiClient(): StrapiClientInstance | null {
  if (!STRAPI_URL) {
    return null;
  }

  if (!strapiClientSingleton) {
    const normalizedBaseUrl = `${STRAPI_URL.replace(/\/+$/, "")}/api`;
    strapiClientSingleton = strapi({
      baseURL: normalizedBaseUrl,
      ...(STRAPI_TOKEN ? { auth: STRAPI_TOKEN } : {}),
    });
  }

  return strapiClientSingleton;
}

function mapStrapiProduct(item: StrapiProduct, strapiBaseUrl: string): Product {
  const rawImgUrl = item.image?.url || "/images/shop-stock.webp";
  const fullImgUrl = rawImgUrl.startsWith("http")
    ? rawImgUrl
    : `${strapiBaseUrl.replace(/\/+$/, "")}${rawImgUrl}`;

  const specsEn = Array.isArray(item.specs_en) ? item.specs_en : [];
  const specsKn = Array.isArray(item.specs_kn) ? item.specs_kn : specsEn;

  return {
    id: String(item.documentId || item.id),
    slug: item.slug || `product-${item.id}`,
    category: item.category || "drip",
    name: {
      en: item.name_en || "Irrigation Product",
      kn: item.name_kn || item.name_en || "ನೀರಾವರಿ ಉತ್ಪನ್ನ",
    },
    subtitle: {
      en: item.subtitle_en || "",
      kn: item.subtitle_kn || item.subtitle_en || "",
    },
    price: Number(item.price || 0),
    unit: {
      en: item.unit_en || "per Unit",
      kn: item.unit_kn || "ಪ್ರತಿ ಯೂನಿಟ್‌ಗೆ",
    },
    specs: {
      en: specsEn,
      kn: specsKn,
    },
    badge: item.badge_en
      ? { en: item.badge_en, kn: item.badge_kn || item.badge_en }
      : undefined,
    image: fullImgUrl,
    inStock: item.inStock !== false,
  };
}

async function fetchProductsFromStrapi(): Promise<Product[]> {
  const client = getStrapiClient();
  if (!client || !STRAPI_URL) {
    return PRODUCTS;
  }

  try {
    const response = await client.collection("products").find({
      populate: ["image"],
      sort: ["createdAt:desc"],
    });

    const items = (response?.data ?? []) as unknown as StrapiProduct[];
    if (!Array.isArray(items) || items.length === 0) {
      return PRODUCTS;
    }

    return items.map((item) => mapStrapiProduct(item, STRAPI_URL));
  } catch (error) {
    console.warn("Strapi unreachable, using local catalog data.", error);
    return PRODUCTS;
  }
}

/**
 * Cached Strapi product fetcher tagged with 'products' for on-demand ISR
 * via /api/revalidate, with a 60s fallback revalidation window.
 */
export const getProducts = unstable_cache(
  fetchProductsFromStrapi,
  ["strapi-products"],
  {
    tags: ["products"],
    revalidate: 60,
  }
);

export function buildWhatsAppLink(message: string): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
