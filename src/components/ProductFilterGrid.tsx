"use client";

import { useState } from "react";
import Image from "next/image";
import * as Tabs from "@radix-ui/react-tabs";
import {
  WhatsappLogo,
  CheckCircle,
  Tag,
} from "@phosphor-icons/react";
import { CATEGORIES, CategoryId, Product } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

interface ProductFilterGridProps {
  products: Product[];
  lang: "en" | "kn";
}

export default function ProductFilterGrid({
  products,
  lang,
}: ProductFilterGridProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <Tabs.Root
      value={activeCategory}
      onValueChange={(val) => setActiveCategory(val as CategoryId)}
    >
      {/* Accessible Radix Category Tabs */}
      <Tabs.List
        aria-label="Product Categories"
        className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 no-scrollbar"
      >
        {CATEGORIES.map((cat) => (
          <Tabs.Trigger
            key={cat.id}
            value={cat.id}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap border transition data-[state=active]:bg-teal data-[state=active]:text-white data-[state=active]:border-teal data-[state=inactive]:bg-white data-[state=inactive]:text-ink data-[state=inactive]:border-sand-dark hover:border-teal/50"
          >
            {cat.label[lang]}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const productWa = buildWhatsAppLink(
            lang === "en"
              ? `Namaste Ashwini Enterprises, I want to enquire about:
*${product.name.en}* (Listed Rate: ₹${product.price.toLocaleString("en-IN")} ${product.unit.en}).
Please share stock availability and best quote.`
              : `ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ನನಗೆ *${product.name.kn}* (ದರ: ₹${product.price.toLocaleString("en-IN")} ${product.unit.kn}) ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.`
          );

          return (
            <article
              key={product.id}
              className="group bg-white rounded-xl border border-sand-dark hover:border-teal/60 transition overflow-hidden flex flex-col shadow-xs"
            >
              {/* Product Image */}
              <div className="relative aspect-[16/10] w-full bg-sand border-b border-sand-dark overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name[lang]}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-terracotta text-white font-mono text-[11px] uppercase tracking-wider font-semibold shadow-xs">
                    <Tag weight="bold" className="w-3 h-3" />
                    {product.badge[lang]}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-alabaster/95 text-teal font-mono text-[11px] font-semibold border border-sand-dark">
                  <CheckCircle weight="fill" className="w-3.5 h-3.5" />
                  {lang === "en" ? "IN STOCK" : "ಲಭ್ಯವಿದೆ"}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-serif text-xl text-ink leading-snug">
                    {product.name[lang]}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {product.subtitle[lang]}
                  </p>

                  {/* Technical Specs in JetBrains Mono */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {product.specs[lang].map((spec, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[11px] px-2.5 py-1 rounded bg-alabaster border border-sand-dark text-ink"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price + Direct WhatsApp Action */}
                <div className="pt-4 border-t border-sand-dark space-y-3.5">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-mono text-2xl font-bold text-ink tabular-nums">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="block text-xs font-medium text-ink-muted mt-0.5">
                        {product.unit[lang]}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase text-teal bg-teal-light px-2.5 py-1 rounded font-semibold">
                      {lang === "en" ? "Store Rate" : "ನೇರ ದರ"}
                    </span>
                  </div>

                  <a
                    href={productWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-ink hover:bg-teal text-white font-semibold text-sm transition"
                  >
                    <WhatsappLogo weight="fill" className="w-4 h-4 text-emerald-400" />
                    <span>
                      {lang === "en"
                        ? "Enquire / Order on WhatsApp"
                        : "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ"}
                    </span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Tabs.Root>
  );
}
