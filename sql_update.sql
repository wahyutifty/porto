-- ==========================================
-- 1. UPDATE STRUKTUR TABEL (SOCIAL MEDIA)
-- ==========================================
alter table public.profile
add column if not exists instagram text,
add column if not exists twitter text,
add column if not exists github text,
add column if not exists linkedin text;

-- ==========================================
-- 2. TABEL BARU: TESTIMONIALS & FAQS
-- ==========================================

create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text,
  text text not null,
  rating int default 5,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.faqs (
  id uuid default gen_random_uuid() primary key,
  question text not null,
  answer text not null,
  sort_order int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==========================================
-- 3. SISTEM KEAMANAN (ROW LEVEL SECURITY)
-- ==========================================

ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.software_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;

-- IZINKAN PUBLIK UNTUK MELIHAT (READ ONLY)
DROP POLICY IF EXISTS "Allow Public Select Profile" ON public.profile;
DROP POLICY IF EXISTS "Allow Public Select Projects" ON public.projects;
DROP POLICY IF EXISTS "Allow Public Select Experiences" ON public.experiences;
DROP POLICY IF EXISTS "Allow Public Select Services" ON public.services;
DROP POLICY IF EXISTS "Allow Public Select Software" ON public.software_tools;
DROP POLICY IF EXISTS "Allow Public Select Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow Public Select Faqs" ON public.faqs;

CREATE POLICY "Allow Public Select Profile" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Software" ON public.software_tools FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Faqs" ON public.faqs FOR SELECT USING (true);

-- IZINKAN ADMIN UNTUK CRUD
DROP POLICY IF EXISTS "Allow Admin Access Profile" ON public.profile;
DROP POLICY IF EXISTS "Allow Admin Access Projects" ON public.projects;
DROP POLICY IF EXISTS "Allow Admin Access Experiences" ON public.experiences;
DROP POLICY IF EXISTS "Allow Admin Access Services" ON public.services;
DROP POLICY IF EXISTS "Allow Admin Access Software" ON public.software_tools;
DROP POLICY IF EXISTS "Allow Admin Access Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Allow Admin Access Faqs" ON public.faqs;

CREATE POLICY "Allow Admin Access Profile" ON public.profile FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Experiences" ON public.experiences FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Services" ON public.services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Software" ON public.software_tools FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Testimonials" ON public.testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow Admin Access Faqs" ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);
