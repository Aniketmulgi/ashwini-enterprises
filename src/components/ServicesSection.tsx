"use client";

import {
  WhatsappLogo,
  CompassTool,
  Wrench,
  Check,
} from "@phosphor-icons/react";
import { SERVICES } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

interface ServicesSectionProps {
  lang: "en" | "kn";
}

export default function ServicesSection({ lang }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-sand border-y border-sand-dark py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-terracotta font-semibold">
            {lang === "en" ? "ON-GROUND FIELD SERVICES" : "ಜಮೀನಿನಲ್ಲೇ ತಾಂತ್ರಿಕ ಸೇವೆ"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink mt-2 leading-tight">
            {lang === "en"
              ? "From Acreage Survey to Final Pressure Testing"
              : "ಜಮೀನಿನ ಅಳತೆಯಿಂದ ಹಿಡಿದು ಸಂಪೂರ್ಣ ಅಳವಡಿಕೆಯವರೆಗೆ"}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            {lang === "en"
              ? "Wrong pipe sizing or unmeasured bundles waste money. Our technicians visit your farm, calculate exact material requirements, and lay the system properly."
              : "ತಪ್ಪಾದ ಅಳತೆಯಿಂದ ಸಾಮಗ್ರಿ ಖರೀದಿಸಿದರೆ ಹಣ ವ್ಯರ್ಥವಾಗಬಹುದು. ನಮ್ಮ ತಂತ್ರಜ್ಞರು ನಿಮ್ಮ ಜಮೀನಿಗೆ ಭೇಟಿ ನೀಡಿ ನಿಖರ ಲೆಕ್ಕಾಚಾರದೊಂದಿಗೆ ಅಳವಡಿಸಿಕೊಡುತ್ತಾರೆ."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SERVICES.map((srv, idx) => {
            const waSrv = buildWhatsAppLink(
              lang === "en"
                ? `Namaste Ashwini Enterprises, I would like to book: ${srv.title.en}. My farm village/location is:`
                : `ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ನನಗೆ ಈ ಸೇವೆ ಬೇಕಾಗಿದೆ: ${srv.title.kn}. ನನ್ನ ಜಮೀನಿನ ವಿಳಾಸ:`
            );
            const Icon = idx === 0 ? CompassTool : Wrench;

            return (
              <div
                key={srv.id}
                className="bg-alabaster rounded-xl p-6 sm:p-8 border border-sand-dark flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-sand-dark pb-4">
                    <div className="w-11 h-11 rounded-lg bg-terracotta-light text-terracotta flex items-center justify-center">
                      <Icon weight="duotone" className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider uppercase text-ink-muted">
                      {lang === "en" ? `PHASE // ${srv.step}` : `ಹಂತ // ${srv.step}`}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-ink leading-snug">
                    {srv.title[lang]}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {srv.description[lang]}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {srv.highlights[lang].map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm font-medium text-ink"
                      >
                        <Check
                          weight="bold"
                          className="w-4 h-4 text-teal shrink-0 mt-1"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waSrv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-lg bg-teal hover:bg-teal-dark text-white font-semibold text-sm transition"
                >
                  <WhatsappLogo weight="fill" className="w-4 h-4" />
                  <span>{srv.ctaText[lang]}</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
