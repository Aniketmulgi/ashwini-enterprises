import Navbar from "./Navbar";
import HeroCover from "./HeroCover";
import ProductFilterGrid from "./ProductFilterGrid";
import AcreageEstimator from "./AcreageEstimator";
import ServicesSection from "./ServicesSection";
import ShopProofGallery from "./ShopProofGallery";
import StoreLocationMap from "./StoreLocationMap";
import Footer from "./Footer";
import { Product } from "@/data/catalog";

interface LandingPageProps {
  products: Product[];
  lang: "en" | "kn";
}

export default function LandingPage({ products, lang }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink pb-20 sm:pb-0">
      <Navbar lang={lang} />

      <main className="flex-1">
        {/* 1. Editorial Cover Page */}
        <HeroCover lang={lang} />

        {/* 2. Filterable Product Catalog & Rate Card */}
        <section
          id="products"
          className="py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal font-semibold">
                {lang === "en" ? "TRANSPARENT RATE CARD" : "ಪಾರದರ್ಶಕ ದರ ಪಟ್ಟಿ"}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-2">
                {lang === "en"
                  ? "Irrigation Materials & Current Prices"
                  : "ನೀರಾವರಿ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಇಂದಿನ ದರಗಳು"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-md">
              {lang === "en"
                ? "* Volume discounts apply for multi-acre farm orders. Tap any item to request a final WhatsApp quote."
                : "* ಹೆಚ್ಚಿನ ಎಕರೆ ಜಮೀನಿನ ಖರೀದಿಗೆ ವಿಶೇಷ ರಿಯಾಯಿತಿ ಲಭ್ಯವಿದೆ. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದರ ವಿಚಾರಿಸಿ."}
            </p>
          </div>

          <ProductFilterGrid products={products} lang={lang} />
          <AcreageEstimator lang={lang} />
        </section>

        {/* 3. On-Site Survey & Installation Services */}
        <ServicesSection lang={lang} />

        {/* 4. Real Store & Inventory Proof */}
        <ShopProofGallery lang={lang} />

        {/* 5. Kalaburagi Location Map & Travel Directions */}
        <StoreLocationMap lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
