# 🚀 Porto - Premium Next.js Portfolio Template

Selamat datang di sekuel Portofolio Modern kelas dunia yang dibangun dengan `Next.js 14`, `Tailwind CSS`, `Framer Motion`, dan ditenagai oleh `Supabase` sebagai backend + CMS (Sistem Manajemen Konten/Admin Panel).

## ✨ Fitur Unggulan
- **Desain Premium**: Tampilan _dark mode/monochrome_ modern dengan interaksi sinematik (_micro-animations_ & _parallax_).
- **Mobile First**: Optimal di semua ukuran layar mulai dari *mobile* hingga *ultra-wide*.
- **Admin Dashboard**: Terintegrasi panel CMS untuk mengubah seluruh isi website secara *real-time* (Bebas edit profil, riwayat kerja, project, harga, sampai *software tools* tanpa ngoding lagi!).
- **Bilingual (2 Bahasa)**: Fitur switch bahasa otomatis antara Bahasa Indonesia (ID) & English (EN) yang rapi.
- **Floating WhatsApp**: *Call-to-Action* terintegrasi nomor WA otomatis yang selalu merespon kapan pun visitor tertarik menggunakan jasa Anda.
- **Dark Mode Switch**: Support konversi tampilan *Light/Dark Mode* yang sangat *smooth*.

---

## 💻 Panduan Instalasi (Untuk Pembeli / Klien)

Jika Anda membeli template ini, berikut adalah cara mengaktifkannya di PC maupun hosting/Vercel:

### 1. Buat Project Supabase (Datar / CMS Panel)
1. Buka [Supabase.com](https://supabase.com/) dan buat project baru.
2. Ke menu **SQL Editor**, jalankan script ini secara utuh untuk men-*generate* kerangka databasenya:

```sql
-- 1. Tabel Profile
create table profile (
  id uuid default gen_random_uuid() primary key,
  name text,
  tagline text,
  bio text,
  whatsapp_number text,
  instagram text,
  twitter text,
  github text,
  linkedin text,
  cv_url text,
  avatar_url text,
  availability_status text default 'Available for Work',
  updated_at timestamp with time zone default timezone('utc', now())
);

-- 2. Tabel Services (Bisa berisi pricing / skill)
create table services (
  id uuid default gen_random_uuid() primary key,
  type text not null, -- 'pricing' atau 'skill'
  name text not null,
  price text,
  features jsonb, -- array of strings for pricing
  button_text text default 'Inquire Now',
  is_popular boolean default false,
  sort_order int default 0
);

-- 3. Tabel Projects
create table projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text not null,
  client text,
  year text,
  description text,
  media_url text,
  media_type text default 'image', -- 'image' | 'video' | 'youtube_embed' | 'link'
  action_link text,
  sort_order int default 0,
  created_at timestamp with time zone default timezone('utc', now())
);

-- 4. Tabel Experiences
create table experiences (
  id uuid default gen_random_uuid() primary key,
  type text not null, -- 'work' atau 'education'
  company_or_school text not null,
  role_or_degree text not null,
  year_range text not null,
  sort_order int default 0
);

-- 5. Tabel Software Tools
create table software_tools (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  logo_url text default '',
  sort_order int default 0,
  created_at timestamp with time zone default timezone('utc', now())
);

-- 6. Insert dummy profile (wajib ada 1 row)
insert into profile (name) values ('Nama Anda');
```

3. Pada menu Supabase **Storage**, buat kategori *bucket* bernama **`portfolio_media`** agar CMS bisa mengunggah cover project dan logo profil. Pastikan bucket ini di setting **Public**.

### 2. Hubungkan Kode dengan Supabase Anda
1. Buka folder template (file kode web ini).
2. Buat file baru bernama `.env.local` pada folder *root* proyek.
3. Buka menu **Project Settings -> API** di Supabase, lalu salin URL & Anon Key ke file tersebut:

```env
NEXT_PUBLIC_SUPABASE_URL=https://[ID_PROJECT_ANDA].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh.....[PANJANG_SEKALI]....
NEXT_PUBLIC_DEFAULT_MESSAGE=Halo, saya tertarik bekerjasama dengan Anda.
```

### 3. Jalankan Website Secara Lokal (Development)
Pastikan `Node.js` terbaru sudah terinstal di PC. Buka Terminal pada folder project:

```bash
npm install
npm run dev
```

Buka URL `http://localhost:3000` di dalam *browser*.
Untuk masuk ke konfigurasi konten Anda, buka URL: `http://localhost:3000/admin`.

### 4. Deploy Final ke Vercel (Gratis & Gampang)
1. Unggah *repository* folder ini ke akun GitHub.
2. Singgah & Login ke [Vercel](https://vercel.com).
3. Buat Proyek Baru (**Add New -> Project**).
4. _Import_ Repository Github tersebut.
5. Masuk ke opsi **Environment Variables**, pindahkan ketiga setelan `NEXT_PUBLIC_*` layaknya di poin nomor 2 tadi.
6. Klik tanda ajaib **Deploy**! ✨

> *Peringatan: Template ini mengamankan rahasiamu. File `.env.local` yang berisi kunci rahasia tidak akan ikut tersebar (telah digembok oleh pengaturan `.gitignore`). Klienmu hanya akan mendapat susunan kode bersihnya.*

---

*Hak Cipta / Lisensi Komersial berlaku atas pembelian template portofolio agensi ini.*
