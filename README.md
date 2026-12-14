# Samasta

Prototipe sistem orkestrasi desa wisata dengan dua mode demo: **Wisatawan** dan **Pengurus Desa**. Perpindahan mode tidak memerlukan login.

## Menjalankan

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build produksi:

```bash
npm run build
npm start
```

## Rute utama

- `/` — Isi jumlah orang, durasi, dan budget untuk mencari paket.
- `/hasil-paket` — Lihat rekomendasi sesuai kriteria.
- `/admin` — Mode Pengurus Desa: ekstraksi chat warga dan persetujuan distribusi tamu.
- `/village/[id]` dan `/place/[id]` — Detail desa dan layanan wisata.

Gunakan **Role Switcher** di navbar untuk berpindah antara mode wisatawan dan pengurus.

## Catatan demo

Data paket, AI Parser, dan persetujuan distribusi adalah simulasi tanpa backend. Sebagian data lain disimpan di browser. Autentikasi tidak digunakan untuk alur demo; jangan gunakan konfigurasi ini sebagai kontrol akses produksi.
