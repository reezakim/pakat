# PAKAT

PAKAT adalah pusat bantuan pengguna PIKAT, aplikasi peminjaman inventaris dan kelola aset di bengkel TJKT SMKN 1 Katapang. Isinya panduan langkah demi langkah untuk Siswa, Toolman, Kaprog, dan Admin, daftar pesan galat beserta cara mengatasinya, dan kamus istilah.

Situs ini statis, dibangun dengan Astro dan Starlight. Pencarian berjalan di browser tanpa server.

## Menjalankan

Perlu Node.js 22.23.4 atau lebih baru. Versi yang dipakai saat build ada di `.node-version`.

```sh
npm install      # pasang dependensi
npm run dev      # server lokal di http://localhost:4321
npm run build    # hasil build di folder dist/
npm run preview  # melihat hasil build secara lokal
```

## Struktur src/

```text
src/
  assets/brand/        logo TJKT dan SMKN 1 Katapang
  components/          komponen halaman (pesan galat, penjelas status, pemecah masalah, dll.)
  components/overrides/ pengganti komponen bawaan Starlight (kepala, judul, isi artikel)
  content/docs/        artikel, dikelompokkan per peran: mulai, siswa, toolman, kaprog, admin, rujukan
  content/i18n/        teks antarmuka Starlight dalam bahasa Indonesia
  data/pesan.ts        daftar pesan galat dan peringatan, dipakai halaman Cari pesan galat
  data/shots.ts        daftar tangkapan layar dan keterangannya
  styles/pakat.css     warna, tipografi, dan gaya umum
  config.ts            alamat aplikasi PIKAT (APP_URL)
  content.config.ts    skema frontmatter artikel
```

Tangkapan layar disimpan di `public/shots/<nomor>.png`. Bila berkasnya belum ada, artikel menampilkan kotak "Tangkapan layar menyusul".

## Deploy ke Cloudflare Pages

1. Di dasbor Cloudflare, buka Workers & Pages, lalu buat proyek Pages yang terhubung ke repo ini.
2. Isi pengaturan build:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Cloudflare membaca versi Node dari `.node-version`. Bila build gagal karena versi Node, tambahkan variabel lingkungan `NODE_VERSION` dengan nilai yang sama.
4. Simpan, lalu jalankan deploy. Setiap push ke cabang `main` akan membangun ulang situs.

Bila memakai domain sendiri, sesuaikan `site` di `astro.config.mjs`.
