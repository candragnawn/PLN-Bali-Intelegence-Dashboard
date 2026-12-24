# PLN UID Bali — Humas Intelligence Dashboard

Prototype dashboard untuk Divisi Humas PLN UID Bali: **media monitoring, performa konten TJSL, dan analisis sentimen publik**.

> Semua data pada prototype ini adalah **data dummy (seeded)** untuk keperluan demonstrasi PKL. Belum ada scraping, database, atau model NLP yang terhubung.

Sumber desain: Figma Make — [PLN Bali Intelligence Dashboard](https://www.figma.com/make/qgP3Uo1MipWOn6JKKA33gW/PLN-Bali-Intelligence-Dashboard).

## Fitur
- 4 tab: Executive Overview, Sentimen & Isu Publik, Performa TJSL & Medsos, Kliping Media & Pipeline
- Filter global (rentang waktu, sumber, wilayah) yang menghitung ulang KPI, grafik, feed, dan tabel
- Daftar pantau krisis, detail drawer, simulasi pipeline Bronze → Silver → Gold, modal export laporan
- State loading, kosong, dan gagal (menu "Status Demo" di footer)

## Tech stack
React 19 · TypeScript · Vite · Tailwind CSS v4 (tanpa library chart eksternal)

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
npm run preview
```

## Struktur
```
src/
  App.tsx      # shell, hero, filter global, modal & drawer
  views.tsx    # konten tiap tab + komponen UI bersama
  visuals.tsx  # chart SVG, ikon, peta Bali, thumbnail
  data.ts      # dataset dummy deterministik + helper
  index.css    # Tailwind + design tokens
```

## Roadmap integrasi (PKL)
1. Pipeline Python: ingestion (RSS/Google News, medsos) → Bronze/Silver/Gold (PostgreSQL / DuckDB)
2. Klasifikasi sentimen & topik (IndoBERT)
3. Ganti `src/data.ts` dengan API/endpoint hasil pipeline
