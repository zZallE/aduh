# Desa Jelajah

Desa Jelajah adalah prototipe aplikasi web untuk menjelajahi desa wisata dan menemukan layanan lokal, seperti penginapan, guide, dan UMKM.

## Fitur

- Beranda dengan pencarian dan filter tempat.
- Halaman detail desa di `/village/[id]` dan detail layanan di `/place/[id]`.
- Simpan tempat, profil pengguna, chat demo, serta alur checkout dan pesanan demo.
- Pengajuan sebagai Mitra dan halaman pratinjau untuk pengelolaan Mitra.
- Prototipe halaman Operator untuk kurasi pengajuan dan halaman Admin.
- Antarmuka responsif untuk perangkat mobile dan desktop.

## Animasi dan tata letak

- Perpindahan halaman, kartu, dan grid memakai transisi spring, stagger, serta layout animation bersama.
- Gambar tempat/desa, indikator navigasi, dan pilihan filter menggunakan shared-element transitions.
- Angka ringkasan bergerak dengan spring saat muncul. Preferensi `prefers-reduced-motion` dihormati.
- Grid menyesuaikan jumlah kolom dan jarak berdasarkan ukuran layar; form pengajuan dan edit profil memakai susunan dua kolom di desktop.
- Sudut antarmuka memakai skala radius bersama dan bentuk squircle progresif; angka memakai lining figures tabular agar kolom dan nilai tetap sejajar.

## Teknologi

- Next.js 16 dengan App Router
- React 19
- Tailwind CSS
- Framer Motion
- Lucide React

## Menjalankan proyek

Pastikan Node.js yang kompatibel dengan versi Next.js di proyek dan npm sudah terpasang.

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk membuat dan menjalankan build produksi:

```bash
npm run build
npm start
```

## Halaman utama

| Rute | Keterangan |
| --- | --- |
| `/` | Beranda dan katalog tempat |
| `/village/[id]` | Informasi desa dan layanan di desa tersebut |
| `/place/[id]` | Detail penginapan, guide, atau UMKM |
| `/saved` | Daftar tempat yang disimpan |
| `/chat` | Chat demo |
| `/login`, `/register` | Alur masuk dan pendaftaran demo |
| `/profile`, `/profile/edit` | Profil dan pengaturan profil |
| `/checkout/[id]`, `/orders/[id]` | Alur checkout dan pesanan demo |
| `/partner/apply`, `/partner` | Pengajuan dan pratinjau portal Mitra |
| `/operator` | Pratinjau kurasi pengajuan Mitra |
| `/admin` | Pratinjau pengelolaan aplikasi |
| `/notifications`, `/promo`, `/onboarding` | Notifikasi, promo, dan onboarding |

## Role

Prototipe mengenali empat role: `user`, `mitra`, `operator`, dan `admin`. Fitur yang membutuhkan backend, seperti manajemen akun dan kontrol akses yang aman, belum tersedia.

## Catatan prototipe

- Data contoh katalog berada di `lib/data.js`. Profil, sesi demo, pengajuan Mitra, dan tempat tersimpan menggunakan `localStorage` di browser; data tersebut tidak tersinkron ke server atau database.
- Pendaftaran demo dapat dilanjutkan tanpa OTP. Endpoint OTP dan verifikasi belum dikonfigurasi, sehingga alur OTP belum berfungsi.
- Jangan gunakan data pribadi atau nomor KTP asli. Formulir pengajuan Mitra hanya untuk demo dan belum memiliki penyimpanan aman.
- Login, role, kurasi Operator, dan alur transaksi belum memiliki autentikasi atau backend produksi. Jangan gunakan sebagai sistem operasional.
- Gambar katalog menggunakan `picsum.photos`, sehingga memerlukan koneksi internet.
- Service worker tersedia sebagai prototipe; jangan mengandalkannya untuk akses offline penuh.
