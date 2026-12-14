# Ashwini Enterprises (Kalaburagi) — Editorial Agri-Commerce Website

## Architecture & Component Structure
- `src/components/SmoothScrollProvider.tsx` — Lenis smooth scrolling + Motion top reading progress bar
- `src/components/Navbar.tsx` — Sticky editorial header with Kannada/English URL toggle & direct contact
- `src/components/HeroCover.tsx` — Cover page hero section with real storefront photo, Radix UI tooltips, and spec metrics
- `src/components/ProductFilterGrid.tsx` — Radix UI Tabs category switcher + tabular JetBrains Mono pricing cards
- `src/components/ServicesSection.tsx` — 2-step On-Site Land Survey & Field Installation section
- `src/components/ShopProofGallery.tsx` — Real store inventory & field installation gallery
- `src/components/StoreLocationMap.tsx` — Interactive Google Maps embed for Kalaburagi (`17.3483177, 76.8384758`) + editable travel landmarks
- `src/components/Footer.tsx` — Structured footer + sticky mobile Call/WhatsApp bar
- `src/app/loading.tsx` — Instant skeleton loading UI for route/CMS transitions
- `src/data/catalog.ts` — Single source of truth for shop coordinates, phone/WhatsApp, products, and services
