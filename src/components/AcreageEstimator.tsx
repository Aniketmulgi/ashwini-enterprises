"use client";

import { useMemo, useState } from "react";
import { Calculator, WhatsappLogo, CheckCircle } from "@phosphor-icons/react";
import { PRODUCTS } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/strapi";

type CropId = "watermelon" | "chilli" | "cotton" | "orchard";
type SpacingFt = 4 | 5 | 6 | 12;

interface CropOption {
  id: CropId;
  label: { en: string; kn: string };
  defaultSpacing: SpacingFt;
  usesMulching: boolean;
  mulchMicron: 25 | 30;
}

const CROP_OPTIONS: CropOption[] = [
  {
    id: "watermelon",
    label: { en: "Watermelon / Muskmelon", kn: "ಕಲ್ಲಂಗಡಿ / ಕರಬೂಜ" },
    defaultSpacing: 6,
    usesMulching: true,
    mulchMicron: 25,
  },
  {
    id: "chilli",
    label: { en: "Chilli / Tomato / Vegetables", kn: "ಮೆಣಸಿನಕಾಯಿ / ಟೊಮೆಟೊ / ತರಕಾರಿ" },
    defaultSpacing: 4,
    usesMulching: true,
    mulchMicron: 30,
  },
  {
    id: "cotton",
    label: { en: "Cotton / Row Crops", kn: "ಹತ್ತಿ / ಸಾಲು ಬೆಳೆಗಳು" },
    defaultSpacing: 5,
    usesMulching: false,
    mulchMicron: 25,
  },
  {
    id: "orchard",
    label: { en: "Orchard / Arecanut / Coconut", kn: "ತೋಟಗಾರಿಕೆ / ಅಡಿಕೆ / ತೆಂಗು" },
    defaultSpacing: 12,
    usesMulching: false,
    mulchMicron: 30,
  },
];

const SPACING_OPTIONS: SpacingFt[] = [4, 5, 6, 12];

interface AcreageEstimatorProps {
  lang: "en" | "kn";
}

export default function AcreageEstimator({ lang }: AcreageEstimatorProps) {
  const [cropId, setCropId] = useState<CropId>("watermelon");
  const [acresInput, setAcresInput] = useState<string>("1");
  const [spacingFt, setSpacingFt] = useState<SpacingFt>(6);

  const selectedCrop =
    CROP_OPTIONS.find((c) => c.id === cropId) ?? CROP_OPTIONS[0];

  const handleCropChange = (nextCropId: CropId) => {
    setCropId(nextCropId);
    const crop = CROP_OPTIONS.find((c) => c.id === nextCropId);
    if (crop) {
      setSpacingFt(crop.defaultSpacing);
    }
  };

  const acres = Math.max(0.25, Math.min(100, Number(acresInput) || 0));

  const estimate = useMemo(() => {
    const dripProduct =
      PRODUCTS.find((p) => p.slug === "16mm-inline-drip-pipe-40cm") ??
      PRODUCTS[0];
    const mulch25 =
      PRODUCTS.find((p) => p.slug === "mulching-paper-25-micron") ??
      PRODUCTS[2];
    const mulch30 =
      PRODUCTS.find((p) => p.slug === "mulching-paper-30-micron") ??
      PRODUCTS[3];

    const mulchProduct = selectedCrop.mulchMicron === 30 ? mulch30 : mulch25;

    // 1 Acre = 43,560 sq ft; 1 ft = 0.3048 m
    const dripMeters = Math.ceil(((acres * 43560) / spacingFt) * 0.3048);
    const dripBundles = Math.ceil(dripMeters / 500);
    const dripCost = dripBundles * (dripProduct?.price ?? 2450);

    const mulchRolls = selectedCrop.usesMulching
      ? Math.ceil(dripMeters / 400)
      : 0;
    const mulchCost = mulchRolls * (mulchProduct?.price ?? 1850);

    const totalCost = dripCost + mulchCost;

    return {
      dripMeters,
      dripBundles,
      dripCost,
      mulchRolls,
      mulchCost,
      mulchMicron: selectedCrop.mulchMicron,
      totalCost,
    };
  }, [acres, spacingFt, selectedCrop]);

  const waMessage =
    lang === "en"
      ? `Namaste Ashwini Enterprises, I used your Acreage Estimator:\n• Crop: ${selectedCrop.label.en}\n• Land Area: ${acres} Acre(s)\n• Lateral Spacing: ${spacingFt} ft\n• 16mm Drip Pipe: ${estimate.dripMeters.toLocaleString("en-IN")}m (${estimate.dripBundles} bundles of 500m)\n${
          estimate.mulchRolls > 0
            ? `• Mulching Paper (${estimate.mulchMicron}μ): ${estimate.mulchRolls} rolls (400m each)\n`
            : ""
        }• Estimated Material Cost: ₹${estimate.totalCost.toLocaleString("en-IN")}\nPlease confirm availability and best farm rate.`
      : `ನಮಸ್ಕಾರ ಅಶ್ವಿನಿ ಎಂಟರ್‌ಪ್ರೈಸಸ್, ಜಮೀನು ಅಂದಾಜು ವಿವರ:\n• ಬೆಳೆ: ${selectedCrop.label.kn}\n• ವಿಸ್ತೀರ್ಣ: ${acres} ಎಕರೆ\n• ಸಾಲುಗಳ ಅಂತರ: ${spacingFt} ಅಡಿ\n• 16mm ಡ್ರಿಪ್ ಪೈಪ್: ${estimate.dripMeters.toLocaleString("en-IN")} ಮೀ (${estimate.dripBundles} ಬಂಡಲ್)\n${
          estimate.mulchRolls > 0
            ? `• ಮಲ್ಚಿಂಗ್ ಪೇಪರ್ (${estimate.mulchMicron}μ): ${estimate.mulchRolls} ರೋಲ್\n`
            : ""
        }• ಅಂದಾಜು ವೆಚ್ಚ: ₹${estimate.totalCost.toLocaleString("en-IN")}\nದಯವಿಟ್ಟು ಅಂತಿಮ ದರ ತಿಳಿಸಿ.`;

  const waHref = buildWhatsAppLink(waMessage);

  return (
    <div className="mt-10 sm:mt-12 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-brand-green flex items-center justify-center shrink-0">
            <Calculator className="w-6 h-6" weight="duotone" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-green">
              {lang === "en" ? "Instant Farm Calculator" : "ತಕ್ಷಣದ ಜಮೀನು ಲೆಕ್ಕಾಚಾರ"}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {lang === "en"
                ? "Acreage & Bundle Estimator"
                : "ಎಕರೆ ಮತ್ತು ಬಂಡಲ್ ಅಂದಾಜು ಕ್ಯಾಲ್ಕುಲೇಟರ್"}
            </h3>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
          {lang === "en"
            ? "Calculate required 16mm drip bundles and mulching rolls before visiting the shop."
            : "ಅಂಗಡಿಗೆ ಬರುವ ಮೊದಲು ಬೇಕಾಗುವ ಡ್ರಿಪ್ ಬಂಡಲ್ ಮತ್ತು ಮಲ್ಚಿಂಗ್ ರೋಲ್‌ಗಳ ಅಂದಾಜು ಪಡೆಯಿರಿ."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Crop Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              {lang === "en" ? "1. Select Crop Type" : "1. ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ"}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CROP_OPTIONS.map((crop) => {
                const active = crop.id === cropId;
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => handleCropChange(crop.id)}
                    className={`text-left px-4 py-3 rounded-xl border text-sm font-bold transition ${
                      active
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {crop.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Land Area + Lateral Spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="acres-input"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {lang === "en" ? "2. Land Area (Acres)" : "2. ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)"}
              </label>
              <input
                id="acres-input"
                type="number"
                min="0.25"
                max="100"
                step="0.25"
                value={acresInput}
                onChange={(e) => setAcresInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-base focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
              <div className="flex items-center gap-2 mt-2">
                {["0.5", "1", "2", "5"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAcresInput(preset)}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold border transition ${
                      acresInput === preset
                        ? "bg-brand-green text-white border-brand-green"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {preset} {lang === "en" ? "Ac" : "ಎಕರೆ"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                {lang === "en" ? "3. Lateral Spacing (Feet)" : "3. ಸಾಲುಗಳ ಅಂತರ (ಅಡಿ)"}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {SPACING_OPTIONS.map((sp) => {
                  const active = spacingFt === sp;
                  return (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpacingFt(sp)}
                      className={`py-3 rounded-xl border text-sm font-extrabold transition ${
                        active
                          ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                          : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {sp}ft
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {lang === "en"
                  ? "Standard: 4ft (Vegetables), 6ft (Melons), 12ft (Orchards)"
                  : "ಸಾಮಾನ್ಯ: 4ft (ತರಕಾರಿ), 6ft (ಕಲ್ಲಂಗಡಿ), 12ft (ತೋಟ)"}
              </p>
            </div>
          </div>
        </div>

        {/* Live Estimate Summary */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900 text-white p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {lang === "en" ? "Estimated Requirement" : "ಅಂದಾಜು ಸಾಮಗ್ರಿ ವಿವರ"}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                {acres} {lang === "en" ? "Acre(s)" : "ಎಕರೆ"}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-white">
                    {lang === "en" ? "16mm Inline Drip Pipe" : "16mm ಇನ್‌ಲೈನ್ ಡ್ರಿಪ್ ಪೈಪ್"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {estimate.dripMeters.toLocaleString("en-IN")}m •{" "}
                    {estimate.dripBundles}{" "}
                    {lang === "en" ? "bundles (500m each)" : "ಬಂಡಲ್ (500m)"}
                  </p>
                </div>
                <span className="text-base font-extrabold text-white">
                  ₹{estimate.dripCost.toLocaleString("en-IN")}
                </span>
              </div>

              {estimate.mulchRolls > 0 && (
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {lang === "en"
                        ? `Mulching Paper (${estimate.mulchMicron} Micron)`
                        : `ಮಲ್ಚಿಂಗ್ ಪೇಪರ್ (${estimate.mulchMicron} ಮೈಕ್ರಾನ್)`}
                    </p>
                    <p className="text-xs text-slate-400">
                      {estimate.mulchRolls}{" "}
                      {lang === "en" ? "rolls (400m each)" : "ರೋಲ್ (400m)"}
                    </p>
                  </div>
                  <span className="text-base font-extrabold text-white">
                    ₹{estimate.mulchCost.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-baseline justify-between">
              <span className="text-sm font-bold text-slate-300">
                {lang === "en" ? "Est. Material Total" : "ಅಂದಾಜು ಒಟ್ಟು ವೆಚ್ಚ"}
              </span>
              <span className="text-2xl font-extrabold text-emerald-400">
                ₹{estimate.totalCost.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === "en"
                  ? "Mainline PVC & fittings quoted after free farm survey."
                  : "ಮೇನ್‌ಲೈನ್ PVC ಮತ್ತು ಫಿಟ್ಟಿಂಗ್ಸ್ ಉಚಿತ ಸರ್ವೆ ನಂತರ ತಿಳಿಸಲಾಗುವುದು."}
              </span>
            </div>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm transition shadow-md"
          >
            <WhatsappLogo className="w-5 h-5" weight="fill" />
            <span>
              {lang === "en"
                ? "Send Estimate on WhatsApp"
                : "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಅಂದಾಜು ಕಳುಹಿಸಿ"}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
