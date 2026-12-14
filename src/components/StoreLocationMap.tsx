"use client";

import {
  MapPin,
  NavigationArrow,
  Clock,
  PhoneCall,
  Truck,
  ArrowSquareOut,
} from "@phosphor-icons/react";
import { SHOP_INFO } from "@/data/catalog";

interface StoreLocationMapProps {
  lang: "en" | "kn";
}

export default function StoreLocationMap({ lang }: StoreLocationMapProps) {
  return (
    <section
      id="location"
      className="bg-sand/60 border-t border-sand-dark py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta font-semibold">
              {lang === "en" ? "STORE LOCATION & DIRECTIONS" : "ಅಂಗಡಿಯ ವಿಳಾಸ ಮತ್ತು ದಾರಿ"}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-2">
              {lang === "en"
                ? "Visit Our Kalaburagi Shop"
                : "ನಮ್ಮ ಕಲಬುರಗಿ ಮಳಿಗೆಗೆ ಭೇಟಿ ನೀಡಿ"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SHOP_INFO.location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-sm shadow-xs transition"
            >
              <NavigationArrow weight="fill" className="w-4 h-4" />
              <span>
                {lang === "en"
                  ? "Navigate via Google Maps"
                  : "ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ದಾರಿ ನೋಡಿ"}
              </span>
            </a>
            <a
              href={SHOP_INFO.location.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-white hover:bg-sand text-ink border border-sand-dark font-semibold text-sm transition"
            >
              <span>{lang === "en" ? "Open Place Pin" : "ಸ್ಥಳ ತೆರೆಯಿರಿ"}</span>
              <ArrowSquareOut weight="bold" className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Google Maps Embed (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-sand-dark bg-white shadow-xs min-h-[340px] sm:min-h-[420px]">
            <iframe
              title="Ashwini Enterprises Kalaburagi Location Map"
              src={SHOP_INFO.location.embedUrl}
              className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Editable Travel & Pickup Guide Card (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-sand-dark p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-light text-teal flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin weight="duotone" className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {lang === "en" ? "EXACT ADDRESS" : "ವಿಳಾಸ"}
                  </span>
                  <p className="font-semibold text-ink text-base mt-0.5">
                    {SHOP_INFO.address[lang]}
                  </p>
                  <p className="font-mono text-xs text-teal mt-1">
                    GPS: {SHOP_INFO.location.lat}, {SHOP_INFO.location.lng}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-light text-teal flex items-center justify-center shrink-0 mt-0.5">
                  <Clock weight="duotone" className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {lang === "en" ? "WORKING HOURS" : "ಅಂಗಡಿ ಸಮಯ"}
                  </span>
                  <p className="font-medium text-ink text-sm mt-0.5">
                    {SHOP_INFO.hours[lang]}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-sand-dark space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-terracotta font-semibold">
                  <Truck weight="bold" className="w-4 h-4" />
                  <span>
                    {lang === "en"
                      ? "FARMER PICKUP & TRAVEL NOTES"
                      : "ರೈತರಿಗೆ ಸಾರಿಗೆ ಮತ್ತು ಲೋಡಿಂಗ್ ಮಾಹಿತಿ"}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-ink-muted">
                  {SHOP_INFO.location.landmarks[lang].map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-xs text-teal font-bold mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={`tel:${SHOP_INFO.phone.replace(/\s+/g, "")}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-ink hover:bg-teal text-white font-semibold text-sm transition"
            >
              <PhoneCall weight="fill" className="w-4 h-4" />
              <span>
                {lang === "en"
                  ? `Call for Landmark Help: ${SHOP_INFO.phone}`
                  : `ದಾರಿ ಮಾಹಿತಿಗೆ ಕರೆ ಮಾಡಿ: ${SHOP_INFO.phone}`}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
