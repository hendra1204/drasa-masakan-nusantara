-- Skema tabel resep untuk Masakan Nusantara (d'Rasa).
-- Jalankan di: Supabase Dashboard → SQL Editor → New query → Run.

create table if not exists public.recipes (
  id          text primary key,
  name        text not null,
  category    text not null,
  image       text,
  rating      numeric(2, 1) default 0,
  cook_time   integer default 0,
  description text,
  ingredients jsonb not null default '[]',
  steps       jsonb not null default '[]',
  tips        jsonb not null default '[]',
  created_at  timestamptz default now()
);

-- Indeks untuk filter per kategori.
create index if not exists recipes_category_idx on public.recipes (category);

-- Row Level Security: aktif, dengan akses BACA publik (anon key) saja.
-- Tidak ada policy insert/update/delete → publik tidak bisa mengubah data.
alter table public.recipes enable row level security;

drop policy if exists "Public read recipes" on public.recipes;
create policy "Public read recipes"
  on public.recipes
  for select
  using (true);
