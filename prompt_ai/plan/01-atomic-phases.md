# Atomic Phase Plan — KopiTetes Pro (Single-Page Landing Page)

## Brand & Campaign Summary
- **Brand:** KopiTetes Pro
- **Product:** Alat Seduh Cold Brew Portable (Ekstraksi Vakum Mikro 10 Menit)
- **Objective:** High-conversion single-page landing page for Meta Ads & Google Ads traffic — 1 primary offer, 1 consistent CTA, zero distracting multi-page navigation.
- **Visual System:** Warm Espresso Amber (`--primary: #b45309`, dark `#f59e0b`), Warm Cream canvas (`#faf7f2` / dark `#0f0b08`), high-contrast Emerald conversion CTA (`#047857` / dark `#059669`), crisp warm borders, Geist typography.

---

## Phase 1: Cleanup, Environment & Foundation Config
- [ ] Hapus rute demo `src/app/demo-encryption/` agar tidak masuk ke build produksi.
- [ ] Update `e2e/app.test.ts` (hapus import & test suite `demo-encryption/actions`, perbarui ekspektasi `manifestData.name` menjadi `"KopiTetes Pro"`).
- [ ] Update `playwright/app.browser.ts` agar memverifikasi landing page KopiTetes Pro dan alur 404 tanpa `/demo-encryption`.
- [ ] Update `.env` (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`).
- [ ] Update `src/app/manifest.ts`, `src/lib/seo.ts`, `src/app/layout.tsx`, dan `src/app/global-error.tsx` untuk identitas KopiTetes Pro & palette warna tema.

## Phase 2: Design System Tokens & i18n Dictionaries
- [ ] Setup design tokens lengkap Light & Dark Mode di `src/app/globals.css` (Warm Cream, Espresso Ink, Espresso Amber, High-Contrast Emerald CTA, focus-visible, `overflow-x: clip`, `prefers-reduced-motion`).
- [ ] Perbarui `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur key identik (mempertahankan `common`, `nav`, `theme`, `home`, `metadata`, `error`, `footer`, `demo` + menambah namespace `landing`).

## Phase 3: Product Data, Ad Tracking & Local Visual Assets
- [ ] Buat data penawaran terstruktur di `src/data/offer.json` dan loader bertipe ketat di `src/data/landing-data.ts` (paket promo, perbandingan masalah vs solusi, spesifikasi, testimoni terverifikasi, FAQ, konfigurasi WhatsApp).
- [ ] Buat utilitas tracking iklan di `src/lib/ad-tracker.ts` (`trackCtaClick`, `trackLead`, `buildWhatsAppOrderUrl`) siap pasang Meta Pixel (`fbq`) & Google Ads (`gtag`) tanpa `any`.
- [ ] Buat unit test `src/lib/__tests__/ad-tracker.test.ts`.
- [ ] Buat aset visual produk lokal SVG berkualitas tinggi di `public/images/`:
  - `public/images/kopitetes-hero.svg`
  - `public/images/kopitetes-anatomy.svg`
  - `public/images/kopitetes-bundle.svg`

## Phase 4: Shared & Interactive Landing Components
- [ ] `src/app/_components/icons.tsx` — Koleksi ikon SVG inline tajam (tanpa package baru & tanpa emoji).
- [ ] `src/app/_components/section-wrapper.tsx` — Container terpusat konsisten dan semantic `<section>`.
- [ ] `src/app/_components/cta-button.tsx` — Tombol CTA utama kontras tinggi dengan integrasi `trackCtaClick`.
- [ ] `src/app/_components/countdown-timer.tsx` — Timer hitung mundur promo live bebas hydration mismatch dengan `tabular-nums`.
- [ ] `src/app/_components/faq-accordion.tsx` — Accordion FAQ interaktif aksesibel (`aria-expanded`, `aria-controls`).
- [ ] `src/app/_components/quick-order-form.tsx` — Form order cepat & generator pesan WhatsApp pre-filled + feedback tracking `trackLead`.
- [ ] `src/app/_components/quick-order-modal.tsx` — Modal checkout cepat aksesibel (Escape & backdrop close) untuk klik CTA instan.
- [ ] `src/app/_components/sticky-cta-bar.tsx` — Sticky bottom CTA bar responsif khusus mobile.

## Phase 5: Single-Page Conversion Flow Assembly (`/`)
- [ ] Rakit halaman utama `src/app/page.tsx` (Server Component dengan `getCurrentDictionary()` & JSON-LD `WebSite` + `Product`) dan `src/app/_components/landing-page-client.tsx`:
  - Ultra-minimal header (hanya logo + 1 CTA, nol nav multi-halaman; `ThemeSwitcher` & `LanguageSwitcher` tetap disimpan namun tidak dirender)
  - Hero section dengan offer, harga coret, visual produk `next/image` (`preload={true}`), dan 1 CTA utama
  - Problem vs Solution comparison
  - Spesifikasi teknis, anatomi produk, isi paket & garansi
  - Social proof statistik & testimoni pembeli terverifikasi
  - Penawaran urgensi + live countdown timer + pilihan paket promo
  - FAQ accordion interaktif
  - Final quick order / WhatsApp section + footer minimalis
  - Sticky mobile CTA bar

## Phase 6: Verification, Quality Gates & Git Push
- [ ] Jalankan `bun run format`
- [ ] Jalankan `bun run typecheck`
- [ ] Jalankan `bun run lint`
- [ ] Jalankan `bun test`
- [ ] Jalankan `bun run build`
- [ ] Commit konvensional & push ke `origin master`.
