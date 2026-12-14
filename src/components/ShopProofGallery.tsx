import Image from "next/image";

interface ShopProofGalleryProps {
  lang: "en" | "kn";
}

export default function ShopProofGallery({ lang }: ShopProofGalleryProps) {
  const cards = [
    {
      image: "/images/shop-stock.webp",
      alt: "Stacked drip irrigation bundles and mulching rolls inside Ashwini Enterprises",
      tag: lang === "en" ? "WAREHOUSE STOCK" : "ಗೋದಾಮು ದಾಸ್ತಾನು",
      title:
        lang === "en"
          ? "Bulk Drip & Mulching Rolls Ready Today"
          : "ಡ್ರಿಪ್ ಬಂಡಲ್ & ಮಲ್ಚಿಂಗ್ ರೋಲ್ ಸದಾ ಸಿದ್ಧ",
      desc:
        lang === "en"
          ? "Full coils of 16mm inline/plain drip pipes and 25/30-micron mulching rolls stocked in Kalaburagi for immediate loading."
          : "16mm ಡ್ರಿಪ್ ಬಂಡಲ್‌ಗಳು ಮತ್ತು 25/30 ಮೈಕ್ರಾನ್ ಮಲ್ಚಿಂಗ್ ರೋಲ್‌ಗಳು ತಕ್ಷಣದ ವಿತರಣೆಗೆ ಲಭ್ಯವಿದೆ.",
    },
    {
      image: "/images/shop-fittings.webp",
      alt: "Complete shelf of drip irrigation valves, joiners, and spare fittings",
      tag: lang === "en" ? "SPARES & VALVES" : "ಬಿಡಿಭಾಗಗಳು",
      title:
        lang === "en"
          ? "Every Valve, Grommet & Filter Under One Roof"
          : "ಪ್ರತಿಯೊಂದು ವಾಲ್ವ್, ಗ್ರೋಮೆಟ್ ಮತ್ತು ಫಿಲ್ಟರ್ ಲಭ್ಯ",
      desc:
        lang === "en"
          ? "Complete racks of take-offs, end caps, screen filters, venturi injectors, and punch tools so your farm work never stalls."
          : "ಟೇಕ್-ಆಫ್, ಎಂಡ್ ಕ್ಯಾಪ್, ಸ್ಕ್ರೀನ್ ಫಿಲ್ಟರ್ ಮತ್ತು ವೆಂಚುರಿ ಕಿಟ್‌ಗಳು ಒಂದೇ ಸೂರಿನಡಿ ಲಭ್ಯ.",
    },
    {
      image: "/images/field-sprinkler.webp",
      alt: "Installed sprinkler system operating across green crops",
      tag: lang === "en" ? "PROVEN YIELD" : "ಪರೀಕ್ಷಿತ ವ್ಯವಸ್ಥೆ",
      title:
        lang === "en"
          ? "Balanced Pressure Across Every Crop Row"
          : "ಪ್ರತಿ ಸಾಲಿಗೂ ಸಮನಾದ ನೀರಿನ ಹರಿವು",
      desc:
        lang === "en"
          ? "Engineered layout ensures uniform water and fertilizer delivery from the first plant to the last corner of your plot."
          : "ಮೊದಲ ಸಾಲಿನಿಂದ ಕೊನೆಯ ಸಾಲಿನವರೆಗೆ ಪ್ರತಿ ಗಿಡಕ್ಕೂ ಸಮನಾಗಿ ನೀರು ಮತ್ತು ಗೊಬ್ಬರ ತಲುಪುತ್ತದೆ.",
    },
  ];

  return (
    <section
      id="shop-proof"
      className="py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full"
    >
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal font-semibold">
          {lang === "en" ? "GENUINE STORE & INVENTORY" : "ನಮ್ಮ ಅಂಗಡಿ & ನೇರ ದಾಸ್ತಾನು"}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-2">
          {lang === "en"
            ? "Inside Ashwini Enterprises"
            : "ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಮಳಿಗೆಯ ನೋಟ"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-sand-dark overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full bg-sand border-b border-sand-dark">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-5 space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-terracotta font-semibold">
                {card.tag}
              </span>
              <h3 className="font-serif text-xl text-ink leading-snug">
                {card.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
