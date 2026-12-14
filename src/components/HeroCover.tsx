"use client";

import Image from "next/image";
import { motion } from "motion/react";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  WhatsappLogo,
  ArrowDownRight,
  SealCheck,
  MapPin,
  Ruler,
  Drop,
  Wrench,
} from "@phosphor-icons/react";
import { SHOP_INFO } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

interface HeroCoverProps {
  lang: "en" | "kn";
}

export default function HeroCover({ lang }: HeroCoverProps) {
  const surveyWaLink = buildWhatsAppLink(
    lang === "en"
      ? "Namaste Ashwini Enterprises, I want to book a Farm Land Survey & Material Estimation for my farm."
      : "ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ನನ್ನ ಜಮೀನಿಗೆ ಡ್ರಿಪ್ ಅಳತೆ ಮತ್ತು ಸಾಮಗ್ರಿ ಅಂದಾಜು (Land Survey) ಬೇಕಾಗಿದೆ."
  );

  const pillars = [
    {
      icon: Drop,
      label: lang === "en" ? "ISI Drip & Rain Pipes" : "ISI ಡ್ರಿಪ್ & ರೈನ್ ಪೈಪ್",
      tip:
        lang === "en"
          ? "UV-stabilized 16mm inline/plain coils & 40mm laser rain pipes in ready stock"
          : "ಬಿಸಿಲಿಗೆ ಬಾಳಿಕೆ ಬರುವ 16mm ಡ್ರಿಪ್ ಬಂಡಲ್ ಮತ್ತು 40mm ರೈನ್ ಪೈಪ್ ಸಿದ್ಧ ಸ್ಟಾಕ್",
    },
    {
      icon: Ruler,
      label: lang === "en" ? "On-Farm Land Survey" : "ಜಮೀನು ಅಳತೆ ಸರ್ವೆ",
      tip:
        lang === "en"
          ? "Accurate acre-by-acre bundle & pressure estimation before you buy"
          : "ಖರೀದಿಸುವ ಮೊದಲೇ ಎಕರೆವಾರು ನಿಖರ ಬಂಡಲ್ ಮತ್ತು ಒತ್ತಡದ ಲೆಕ್ಕಾಚಾರ",
    },
    {
      icon: Wrench,
      label: lang === "en" ? "Full Field Installation" : "ಸಂಪೂರ್ಣ ಅಳವಡಿಕೆ",
      tip:
        lang === "en"
          ? "Complete mainline, filter, venturi & lateral laying by our local crew"
          : "ಮುಖ್ಯ ಪೈಪ್, ಫಿಲ್ಟರ್ ಮತ್ತು ಡ್ರಿಪ್ ಲೈನ್ ಸಂಪೂರ್ಣ ಜೋಡಣೆ",
    },
  ];

  return (
    <section
      id="cover"
      className="relative bg-alabaster border-b border-sand-dark overflow-hidden"
    >
      {/* Subtle architectural grid hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#E5DDD0_1px,transparent_1px),linear-gradient(to_bottom,#E5DDD0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-14 sm:pb-20">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-sand-dark">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal">
            <SealCheck weight="duotone" className="w-5 h-5 text-teal shrink-0" />
            <span>{SHOP_INFO.dealerBadge[lang]}</span>
          </div>
          <a
            href="#location"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-terracotta transition"
          >
            <MapPin weight="fill" className="w-4 h-4 text-terracotta" />
            <span>17.3483° N, 76.8385° E • KALABURAGI</span>
          </a>
        </div>

        {/* Cover Page Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Statement (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta font-semibold">
              {lang === "en"
                ? "AGRICULTURAL IRRIGATION SUPPLY & FIELD ENGINEERING"
                : "ಕೃಷಿ ಹನಿ ನೀರಾವರಿ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಜಮೀನು ಅಳವಡಿಕೆ"}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-ink leading-[1.08] tracking-tight">
              {lang === "en" ? (
                <>
                  Honest Irrigation Materials,{" "}
                  <span className="italic text-teal">Measured &amp; Installed</span>{" "}
                  for Your Farm.
                </>
              ) : (
                <>
                  ಗುಣಮಟ್ಟದ ನೀರಾವರಿ ಸಾಮಗ್ರಿಗಳು —{" "}
                  <span className="italic text-teal">
                    ನಿಮ್ಮ ಜಮೀನಿಗೆ ಅಳತೆ ಮಾಡಿ ಅಳವಡಿಸಿಕೊಡುತ್ತೇವೆ.
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              {lang === "en"
                ? "From ISI-certified 16mm drip laterals, laser rain pipes, and rotary sprinklers to 25 & 30-micron watermelon and pumpkin mulching rolls—visit our Kalaburagi store or book an on-farm survey."
                : "ISI ಪ್ರಮಾಣಿತ 16mm ಡ್ರಿಪ್ ಪೈಪ್‌ಗಳು, ಲೇಸರ್ ರೈನ್ ಪೈಪ್, ಸ್ಪ್ರಿಂಕ್ಲರ್‌ಗಳು ಮತ್ತು ಕಲ್ಲಂಗಡಿ ಹಾಗೂ ಕುಂಬಳಕಾಯಿ ಬೆಳೆಗಳಿಗೆ ಮಲ್ಚಿಂಗ್ ಪೇಪರ್ ನೇರ ದರದಲ್ಲಿ ಲಭ್ಯ."}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={surveyWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-teal hover:bg-teal-dark text-white font-semibold text-base shadow-sm transition"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                <span>
                  {lang === "en"
                    ? "Book Farm Survey on WhatsApp"
                    : "ಜಮೀನು ಸರ್ವೆಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ"}
                </span>
              </a>

              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-sand hover:bg-sand-dark/60 text-ink border border-sand-dark font-semibold text-base transition"
              >
                <span>
                  {lang === "en" ? "Check Today's Rate Card" : "ಇಂದಿನ ದರ ಪಟ್ಟಿ ನೋಡಿ"}
                </span>
                <ArrowDownRight weight="bold" className="w-4 h-4 text-terracotta" />
              </a>
            </div>

            {/* Interactive Pillar Badges with Radix Tooltip */}
            <Tooltip.Provider delayDuration={150}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                {pillars.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Tooltip.Root key={idx}>
                      <Tooltip.Trigger asChild>
                        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-sand-dark hover:border-teal/50 cursor-default transition">
                          <div className="w-8 h-8 rounded-lg bg-teal-light text-teal flex items-center justify-center shrink-0">
                            <Icon weight="duotone" className="w-4 h-4" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-ink leading-snug">
                            {item.label}
                          </span>
                        </div>
                      </Tooltip.Trigger>
                      <Tooltip.Portal>
                        <Tooltip.Content
                          sideOffset={6}
                          className="z-50 max-w-xs rounded-lg bg-ink text-alabaster px-3 py-2 text-xs leading-relaxed shadow-lg"
                        >
                          {item.tip}
                          <Tooltip.Arrow className="fill-ink" />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  );
                })}
              </div>
            </Tooltip.Provider>
          </motion.div>

          {/* Right Cover Visual Frame (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-white p-3 border border-sand-dark shadow-md">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-sand">
                <Image
                  src="/images/shop-front.webp"
                  alt="Ashwini Enterprises Storefront in Kalaburagi"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                {/* Crisp overlay caption strip */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/60 to-transparent p-4 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-serif text-lg leading-tight">
                        {SHOP_INFO.name[lang]}
                      </p>
                      <p className="font-mono text-[11px] text-sand/90 mt-0.5">
                        {lang === "en"
                          ? "Direct Store & Bulk Godown • Kalaburagi"
                          : "ನೇರ ಮಳಿಗೆ ಮತ್ತು ಗೋದಾಮು • ಕಲಬುರಗಿ"}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase px-2.5 py-1 rounded bg-terracotta text-white font-semibold shrink-0">
                      {lang === "en" ? "Ready Stock" : "ಸಿದ್ಧ ಸ್ಟಾಕ್"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Spec Bar inside Cover Frame */}
              <div className="grid grid-cols-3 divide-x divide-sand-dark pt-3 mt-1 text-center">
                <div className="px-2">
                  <span className="block font-mono text-sm sm:text-base font-bold text-ink">
                    16mm–40mm
                  </span>
                  <span className="block text-[11px] text-ink-muted">
                    {lang === "en" ? "All Pipe Sizes" : "ಎಲ್ಲಾ ಅಳತೆ"}
                  </span>
                </div>
                <div className="px-2">
                  <span className="block font-mono text-sm sm:text-base font-bold text-ink">
                    25 &amp; 30µm
                  </span>
                  <span className="block text-[11px] text-ink-muted">
                    {lang === "en" ? "Mulching Rolls" : "ಮಲ್ಚಿಂಗ್ ರೋಲ್"}
                  </span>
                </div>
                <div className="px-2">
                  <span className="block font-mono text-sm sm:text-base font-bold text-teal">
                    100%
                  </span>
                  <span className="block text-[11px] text-ink-muted">
                    {lang === "en" ? "Field Support" : "ಸ್ಥಳ ಸೇವೆ"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
