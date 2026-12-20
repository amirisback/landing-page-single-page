Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Landing Page (Single Page)
- **Bentuk:** 1 halaman fokus pada 1 penawaran dan 1 tombol aksi (CTA).
- **Alasan:** Menjaga fokus pengunjung dari iklan (Meta/Google Ads) agar langsung beli atau chat tanpa terdistraksi menu lain.
- **Cocok Untuk:** Produk tunggal, promo musiman, jasa beriklan, webinar.

## ⚠️ Constraints & Rules

- Wajib 1 halaman utama (`/`), **tanpa navbar multi-halaman** yang mendistraksi fokus konversi.
- Fokus pada **1 penawaran utama** dan **1 CTA konsisten** (beli sekarang / daftar / chat WhatsApp) yang muncul di hero, tengah halaman, dan sticky bar mobile.
- Optimasi kecepatan muat (LCP cepat) agar traffic dari Meta/Google Ads tidak bounce.
- Sediakan placeholder event tracking (`trackCtaClick`, `trackLead`) untuk integrasi Meta Pixel / Google Ads Conversion.
- Pastikan copywriting persuasif (Problem -> Agitate -> Solution -> Social Proof -> Urgency -> FAQ -> CTA).

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk detail penawaran, paket/harga promo, testimoni pembeli, dan FAQ.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`cta-button`, `sticky-cta-bar`, `section-wrapper`, `countdown-timer`, dll)
  3. Buat setiap section landing page di `/` secara berurutan
  4. Polish: animasi ringan, transitions, responsive check, dan audit CWV
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
