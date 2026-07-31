# Portofolio

Portofolio pribadi Muhamad Arjun Dewana, S.T — Computer Engineering graduate yang fokus ke AI Engineering & Research, back-end development, dan embedded systems. Situs ini menampilkan proyek-proyek yang telah dikerjakan, keahlian teknis, dan informasi kontak.

Live: https://jundewana.github.io/Portofolio

## Struktur Proyek

- `index.html` — Halaman utama portofolio (single-page, tanpa build step).
- `404.html` — Halaman error kustom untuk GitHub Pages.
- `assets/`
  - `images/` — Gambar, foto project, dan favicon.
  - `files/` — File yang bisa diunduh (CV).
  - `js/`
    - `main.js` — Interaksi UI (nav mobile, animasi ketik, filter project, smooth scroll).
    - `projects-data.js` — Data semua project. **Tambah project baru cukup edit file ini**, tidak perlu sentuh HTML/CSS.
  - `styles/main.css` — Semua styling, tema dark pixel/retro dengan CSS custom properties di `:root`.

## Fitur

- Filter project berdasarkan kategori (All / Software / AI / Embedded).
- Section Contact dengan tautan Email & WhatsApp langsung, serta tombol download CV.
- Data-driven project cards — nambah project baru cukup tambah satu object di `assets/js/projects-data.js`.
- Desain responsif dengan tema pixel/CRT (font VT323 & Handjet, efek flicker, scanline overlay).

## Cara Menjalankan Lokal

Buka `index.html` langsung di browser, atau jalankan static server sederhana:

```
python -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Kontak

- **Email:** arjuna.dewana@gmail.com
- **GitHub:** [Jundewana](https://github.com/Jundewana)
- **Instagram:** [jundewana](https://www.instagram.com/jundewana/)
- **LinkedIn:** [jundewana](https://www.linkedin.com/in/jundewana/)
