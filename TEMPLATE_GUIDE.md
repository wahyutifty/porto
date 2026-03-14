# Portfolio Hub & Template Guide

Selamat datang di template Portfolio Hub! Template ini dirancang untuk kreator, desainer grafis, dan video editor untuk menampilkan karya-karyanya dengan estetika modern yang premium.

## 🚀 Persiapan Awal
1. Pastikan Anda sudah menginstal **Node.js**.
2. Buka terminal di folder project ini (`e:/kodingan/porto` atau sesuai lokasi direktori Anda).
3. Jalankan perintah instalasi dependensi (hanya perlu dilakukan sekali jika `node_modules` belum ada):
   ```bash
   npm install
   ```
4. Jalankan project di local server:
   ```bash
   npm run dev
   ```
5. Buka web browser dan akses [http://localhost:3000](http://localhost:3000).

---

## 🎨 Panduan Kustomisasi Konten

Sebagian besar konten dibuat sebagai "placeholder" yang bisa dengan mudah Anda sesuaikan di dalam folder `src/components/`. Berikut adalah cara mengganti masing-masing konten:

### 1. Mengubah Identitas Website (Nama, Logo, dan Navbar)
- **Lokasi file**: `src/components/navbar.tsx` dan `src/components/footer.tsx`
- **Cara mengubah**:
  - Cari teks `AGENCY` (atau nama brand) pada komponen `Navbar` dan `Footer`.
  - Ubah link "Let's Talk" atau "WhatsApp" dengan mengganti properti `href="https://wa.me/1234567890"` menjadi nomor WhatsApp Anda (format: `628123...`).
  - Untuk mengubah menu yang ada, cari _array_ `navLinks` di `navbar.tsx` dan ubah teks atau link-nya.

### 2. Mengubah Hero Section (Halaman Utama)
- **Lokasi file**: `src/components/hero-section.tsx`
- **Cara mengubah**:
  - Di dalam file ini, Anda akan melihat teks utama seperti _"Showcase your masterpiece visually."_ dan deskripsinya.
  - Silakan ubah teks di dalam elemen `<h1>` dan `<p>` sesuai kebutuhan copywriting Anda.

### 3. Memasukkan Portofolio & Gambar (Masonry Grid)
- **Lokasi file**: `src/components/masonry-grid.tsx`
- **Cara mengubah**:
  - Cari _array_ data `portfolioItems`. Setiap item memiliki id, title, category, height, dan color.
  - Saat ini, thumbnail menggunakan kotak berwarna dari Tailwind (misal: `bg-blue-300`). Untuk menambahkan gambar asli, impor komponen `Image` dari `next/image` milik Next.js, dan gantikan box berwarna tersebut dengan tag `<Image src="/path-ke-gambar.jpg" alt="Judul" layout="fill" objectFit="cover" />`.
  - Gambar dapat Anda letakkan di folder `public/`.

### 4. Mengubah Data Instagram Feed
- **Lokasi file**: `src/components/instagram-feed.tsx`
- **Cara mengubah**:
  - Grid Instagram saat ini direpresentasikan oleh warna solid.
  - Cari _array_ `feedData` dan sesuaikan statistik `likes` dan `comments`-nya.
  - Sama seperti Portofolio, Anda bisa memasukkan tag `<img>` atau `<Image>` di dalam _looping_ grid untuk menampilkan screenshot feed atau foto Instagram Anda sesungguhnya.

### 5. Mengganti Video Showcase
- **Lokasi file**: `src/components/video-showcase.tsx`
- **Cara mengubah**:
  - Cari variabel `videos`.
  - Template ini memberikan placeholder background. Untuk menggunakan video sungguhan, Anda bisa menambahkan tag `<video autoPlay loop muted src="/path-video.mp4" className="w-full h-full object-cover" />` di dalam masing-masing grid, atau embed dari Youtube/Vimeo.

### 6. Menyesuaikan Paket Jasa / Harga (Pricing Section)
- **Lokasi file**: `src/components/pricing-section.tsx`
- **Cara mengubah**:
  - Cari variabel _array_ `plans`.
  - Disana terdapat nama plan, harga, fitur (di array `features`), dan _buttonText_. Anda hanya perlu memodifikasi teks di dalam array ini dan tabel harga di website akan otomatis ter-update dan tersusun rapi.

## 🌈 Kustomisasi Tema/Warna (Dark & Light Mode)
Pengaturan warna global (termasuk warna background dan foreground/teks) diatur murni lewat Tailwind CSS.
- Buka file `src/app/globals.css`.
- Anda akan melihat blok `:root` untuk tema Light Mode dan class `.dark` untuk tema Dark Mode.
- Ubah kode HEX HTML, contoh: `--background: #09090b` menjadi warna gelap lain yang Anda inginkan (misal Midnight Blue).

---

Terima Kasih telah menggunakan Portfolio Hub. Jika Anda memiliki pertanyaan lebih lanjut mengenai pengembangan, dokumentasi Next.js (`https://nextjs.org/docs`) dan Tailwind CSS (`https://tailwindcss.com/docs`) dapat menjadi rujukan utama Anda.
