"use client";

import Image from "next/image";
import {
  PhoneCall,
  WhatsappLogo,
  NavigationArrow,
} from "@phosphor-icons/react";
import { SHOP_INFO } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

interface FooterProps {
  lang: "en" | "kn";
}

export default function Footer({ lang }: FooterProps) {
  const surveyWaLink = buildWhatsAppLink(
    lang === "en"
      ? "Namaste Ashwini Enterprises, I want an irrigation estimate for my farm."
      : "ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ನನ್ನ ಜಮೀನಿಗೆ ನೀರಾವರಿ ಅಂದಾಜು ವೆಚ್ಚ ಬೇಕಾಗಿದೆ."
  );

  return (
    <>
      <footer className="bg-ink text-alabaster border-t border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Col 1: Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white p-1 shrink-0">
                  <Image
                    src="/images/logo.webp"
                    alt="Ashwini Enterprises"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-white">
                    {SHOP_INFO.name[lang]}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-sand/80">
                    {SHOP_INFO.dealerBadge[lang]}
                  </p>
                </div>
              </div>
              <p className="text-sm text-sand/80 leading-relaxed max-w-md">
                {SHOP_INFO.tagline[lang]}
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-sand/60">
                {lang === "en" ? "NAVIGATION" : "ವಿಭಾಗಗಳು"}
              </p>
              <ul className="space-y-2 text-sm text-sand/90">
                <li>
                  <a href="#cover" className="hover:text-white transition">
                    {lang === "en" ? "Home & Overview" : "ಮುಖಪುಟ"}
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-white transition">
                    {lang === "en" ? "Product Rate List" : "ಉತ್ಪನ್ನಗಳ ದರ ಪಟ್ಟಿ"}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition">
                    {lang === "en" ? "Land Survey & Installation" : "ಜಮೀನು ಸರ್ವೆ & ಅಳವಡಿಕೆ"}
                  </a>
                </li>
                <li>
                  <a href="#location" className="hover:text-white transition">
                    {lang === "en" ? "Kalaburagi Store Map" : "ಕಲಬುರಗಿ ಅಂಗಡಿ ನಕ್ಷೆ"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Direct Farmer Desk */}
            <div className="md:col-span-4 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-sand/60">
                {lang === "en" ? "FARMER HELPDESK" : "ರೈತ ಸಹಾಯವಾಣಿ"}
              </p>
              <p className="text-sm text-sand/85">
                {lang === "en"
                  ? "Send your crop type and acreage on WhatsApp for an honest material quotation."
                  : "ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಎಕರೆ ವಿವರವನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ ನಿಖರ ದರ ಪಡೆಯಿರಿ."}
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`tel:${SHOP_INFO.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white text-ink font-mono font-semibold text-xs hover:bg-sand transition"
                >
                  <PhoneCall weight="bold" className="w-4 h-4 text-teal" />
                  <span>{SHOP_INFO.phone}</span>
                </a>
                <a
                  href={surveyWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-teal hover:bg-teal-dark text-white font-semibold text-xs transition"
                >
                  <WhatsappLogo weight="fill" className="w-4 h-4" />
                  <span>{lang === "en" ? "WhatsApp Quote" : "ವಾಟ್ಸಾಪ್"}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sand/60 font-mono">
            <span>
              © {new Date().getFullYear()} {SHOP_INFO.name.en} • Kalaburagi, Karnataka
            </span>
            <a
              href={SHOP_INFO.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sand/80 hover:text-white transition"
            >
              <NavigationArrow weight="bold" className="w-3.5 h-3.5 text-terracotta" />
              <span>17.3483° N, 76.8385° E</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-alabaster/95 backdrop-blur border-t border-sand-dark px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-4px_14px_rgba(0,0,0,0.08)]">
        <a
          href={`tel:${SHOP_INFO.phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-ink text-white font-semibold text-sm"
        >
          <PhoneCall weight="fill" className="w-4 h-4 text-sand" />
          <span>{lang === "en" ? "Call Store" : "ಕರೆ ಮಾಡಿ"}</span>
        </a>
        <a
          href={surveyWaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-teal text-white font-semibold text-sm"
        >
          <WhatsappLogo weight="fill" className="w-4 h-4" />
          <span>{lang === "en" ? "WhatsApp" : "ವಾಟ್ಸಾಪ್"}</span>
        </a>
      </div>
    </>
  );
}
