# Dapur Amy – Website (PRD)
## Problem
Website UMKM Dapur Amy – Bakery & Traditional Cake Pekanbaru: modern, clean, minimalis; maroon/putih, biru hanya border; Poppins; logo dikosongkan; tanpa data palsu.
## Facts from owner
WA 081374539727 · Ketan Talem Durian Rp40.000 · Jl. Umban Sari No. 35 C, Umban Sari, Rumbai, Pekanbaru 28265 (depan Kampus PCR) · Senin–Minggu 06.30–22.00 WIB · Takeout, delivery, parkir gratis, kartu debit · Audience: keluarga, hampers, kantor.
## Architecture
Frontend-only React single page. All business data in `frontend/src/config/site.js`; WhatsApp helpers in `src/lib/whatsapp.js`; sections in `src/components/site/`. Logo slot: `Logo.jsx` (LOGO_SRC empty).
## Implemented (2026-11)
Navbar (sticky, empty logo slot, hamburger), Hero, Trust strip, Best Seller (4), Tentang Kami, Hampers (button filters catalog), Katalog with category filter, Testimoni placeholders, WhatsApp order form (validation + wa.me message), FAQ accordion, Outlet + Google Maps embed, maroon footer (no logo).
## Backlog
P0: other prices, real product photos, Instagram/social URLs, real testimonials.
P1: more catalog items per category; SEO/meta & share preview.
- 2026-11: Logo asli dipasang di navbar (Logo.jsx, public asset URL), footer tetap tanpa logo.
- 2026-11: Teks 'Dapur Amy' (maroon, semibold) ditambahkan di samping logo navbar.
