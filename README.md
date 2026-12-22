# Animated Portfolio

Portofolio Alfa Nailah: beranda dengan lembaran website 3D (WebGL2), halaman `/karya`, dan detail tiap karya.
Vite, React, TypeScript, Tailwind, dan Motion.

## Jalankan

    npm install
    npm run dev

## Cek sebelum push

    npm run lint
    npm test
    npm run build

## Ubah isi

Semua teks, email, nomor WhatsApp, dan daftar karya ada di `src/content.ts`, masing-masing dalam bahasa Inggris (`en`) dan Indonesia (`id`). Bahasa awal mengikuti browser pengunjung, dan bisa dipaksa lewat alamat, misalnya `/?lang=en`.

Untuk menambah karya, tambah satu objek di `projects`, lalu simpan gambarnya di `public/karya/`:

- `<id>-lembar.webp`, 768 x 4096, untuk lembaran 3D di beranda
- `<id>-halaman.webp`, lebar 1120, halaman depan dari atas sampai bawah (tingginya diisi di `pageHeight`)
- `<id>-hp.webp`, 660 x 1428, tampilan HP
- satu gambar 1600 x 1000 untuk tiap fitur

## Alur

Branch baru → commit kecil → push → pull request → review → CI hijau → merge ke `main` → Vercel deploy otomatis.
