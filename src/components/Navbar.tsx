"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall,
  WhatsappLogo,
  Translate,
  MapPin,
  List,
  X,
} from "@phosphor-icons/react";
import { SHOP_INFO } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

interface NavbarProps {
  lang: "en" | "kn";
}

export default function Navbar({ lang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waHref = buildWhatsAppLink(
    lang === "en"
      ? "Namaste Ashwini Enterprises, I visited your website and want to enquire about irrigation materials."
      : "ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ನಾನು ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ನೋಡಿದೆ. ನೀರಾವರಿ ಸಾಮಗ್ರಿಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ."
  );

  const nextLangHref = lang === "en" ? "/?lang=kn" : "/";

  return (
    <header className="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-sand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <a href="#cover" className="flex items-center gap-3 min-w-0 group">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden border border-sand-dark bg-white shrink-0 shadow-xs">
            <Image
              src="/images/logo.webp"
              alt="Ashwini Enterprises Logo"
              fill
              sizes="48px"
              className="object-contain p-1"
              priority
            />
          </div>
          <div className="min-w-0">
            <span className="block font-serif text-lg sm:text-2xl text-ink tracking-tight leading-none truncate">
              {SHOP_INFO.name[lang]}
            </span>
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-teal mt-1 truncate">
              {lang === "en"
                ? "Drip • Sprinklers • Mulching • Kalaburagi"
                : "ಡ್ರಿಪ್ • ಸ್ಪ್ರಿಂಕ್ಲರ್ • ಮಲ್ಚಿಂಗ್ • ಕಲಬುರಗಿ"}
            </span>
          </div>
        </a>

        {/* Desktop Section Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-ink-muted">
          <a href="#products" className="hover:text-teal transition">
            {lang === "en" ? "Rates & Catalog" : "ದರ ಪಟ್ಟಿ"}
          </a>
          <a href="#services" className="hover:text-teal transition">
            {lang === "en" ? "Land Survey & Fitting" : "ಜಮೀನು ಸರ್ವೆ"}
          </a>
          <a href="#shop-proof" className="hover:text-teal transition">
            {lang === "en" ? "Shop Inventory" : "ಅಂಗಡಿ ದಾಸ್ತಾನು"}
          </a>
          <a
            href="#location"
            className="inline-flex items-center gap-1 hover:text-terracotta transition"
          >
            <MapPin weight="bold" className="w-4 h-4 text-terracotta" />
            <span>{lang === "en" ? "Visit Store" : "ಅಂಗಡಿ ವಿಳಾಸ"}</span>
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={nextLangHref}
            scroll={false}
            aria-label="Switch Language"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sand-dark bg-sand/70 hover:bg-sand text-ink text-xs sm:text-sm font-semibold transition"
          >
            <Translate weight="bold" className="w-4 h-4 text-teal" />
            <span>{lang === "en" ? "ಕನ್ನಡ" : "English"}</span>
          </Link>

          <a
            href={`tel:${SHOP_INFO.phone.replace(/\s+/g, "")}`}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sand-dark bg-white hover:bg-sand/50 text-ink text-xs sm:text-sm font-mono font-medium transition"
          >
            <PhoneCall weight="bold" className="w-4 h-4 text-teal" />
            <span>{SHOP_INFO.phone}</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-teal hover:bg-teal-dark text-white text-xs sm:text-sm font-semibold shadow-xs transition"
          >
            <WhatsappLogo weight="fill" className="w-4 h-4" />
            <span className="hidden xs:inline sm:inline">
              {lang === "en" ? "Enquire" : "ವಾಟ್ಸಾಪ್"}
            </span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-sand-dark bg-white hover:bg-sand/50 text-ink transition"
          >
            {mobileMenuOpen ? (
              <X weight="bold" className="w-5 h-5" />
            ) : (
              <List weight="bold" className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-sand-dark bg-alabaster px-4 py-4 space-y-2 shadow-md"
        >
          <a
            href="#products"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-ink hover:bg-sand/70 hover:text-teal transition"
          >
            {lang === "en" ? "Rates & Catalog" : "ದರ ಪಟ್ಟಿ"}
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-ink hover:bg-sand/70 hover:text-teal transition"
          >
            {lang === "en" ? "Land Survey & Fitting" : "ಜಮೀನು ಸರ್ವೆ"}
          </a>
          <a
            href="#shop-proof"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-ink hover:bg-sand/70 hover:text-teal transition"
          >
            {lang === "en" ? "Shop Inventory" : "ಅಂಗಡಿ ದಾಸ್ತಾನು"}
          </a>
          <a
            href="#location"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-ink hover:bg-sand/70 hover:text-terracotta transition"
          >
            <MapPin weight="bold" className="w-4 h-4 text-terracotta" />
            <span>{lang === "en" ? "Visit Store" : "ಅಂಗಡಿ ವಿಳಾಸ"}</span>
          </a>
          <a
            href={`tel:${SHOP_INFO.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-sand-dark bg-white text-sm font-mono font-medium text-ink"
          >
            <PhoneCall weight="bold" className="w-4 h-4 text-teal" />
            <span>{SHOP_INFO.phone}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
