import LandingPage from "@/components/LandingPage";
import { SHOP_INFO } from "@/data/catalog";
import { getProducts } from "@/lib/strapi";

interface HomeProps {
  searchParams?: {
    lang?: string;
  };
}

export default async function Home({ searchParams }: HomeProps) {
  const lang = searchParams?.lang === "kn" ? "kn" : "en";
  const products = await getProducts();

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinienterprises.in";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        name: SHOP_INFO.name.en,
        description: SHOP_INFO.tagline.en,
        url: siteUrl,
        telephone: SHOP_INFO.phone,
        image: `${siteUrl}/images/shop-front.webp`,
        geo: {
          "@type": "GeoCoordinates",
          latitude: SHOP_INFO.location.lat,
          longitude: SHOP_INFO.location.lng,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: SHOP_INFO.address.en,
          addressLocality: "Kalaburagi",
          addressRegion: "Karnataka",
          postalCode: "585102",
          addressCountry: "IN",
        },
        openingHours: "Mo-Sa 08:30-20:00, Su 09:00-14:00",
        priceRange: "₹₹",
      },
      ...products.map((product) => ({
        "@type": "Product",
        name: product.name.en,
        description: product.subtitle.en,
        image: product.image.startsWith("http")
          ? product.image
          : `${siteUrl}${product.image}`,
        sku: product.slug,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price,
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          url: `${siteUrl}/#products`,
        },
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage products={products} lang={lang} />
    </>
  );
}
