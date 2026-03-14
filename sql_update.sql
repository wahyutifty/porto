alter table public.profile
add column if not exists instagram text,
add column if not exists twitter text,
add column if not exists github text,
add column if not exists linkedin text;
