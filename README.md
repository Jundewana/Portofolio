# Portofolio

Portofolio pribadi Muhamad Arjun Dewana, AI Engineer (NLP dan retrieval-augmented generation).

Live: <https://jundewana.github.io/Portofolio/>

## Struktur

- `src/data/site.ts`: **semua konten** (pengalaman, proyek, publikasi, skill, sertifikat, link). Untuk update isi web cukup edit file ini.
- `src/pages/index.astro`: susunan halaman utama.
- `src/pages/404.astro`: halaman 404.
- `src/layouts/Base.astro`: `<head>`, meta SEO/OG, font.
- `src/styles/`: `tokens.css` (warna, font, spasi), `base.css`, `site.css` (styling halaman).
- `public/`: file statis (gambar, CV, favicon), disalin apa adanya.
- `.github/workflows/deploy.yml`: build dan deploy otomatis ke GitHub Pages setiap push ke `main`.

## Menjalankan lokal

```sh
npm install
npm run dev
```

Buka <http://localhost:4321/Portofolio/>. Untuk cek hasil build: `npm run build` lalu `npm run preview`.

## Deploy

Sekali saja: di GitHub buka **Settings, Pages, Build and deployment, Source** dan pilih **GitHub Actions**. Setelah itu setiap push ke `main` akan otomatis build dan publish.

## Kontak

- Email: <arjuna.dewana@gmail.com>
- GitHub: [Jundewana](https://github.com/Jundewana)
- LinkedIn: [jundewana](https://www.linkedin.com/in/jundewana/)
