# Setup Supabase — Masakan Nusantara (d'Rasa)

Aplikasi mengambil data resep dari Supabase bila kredensial diisi. Jika belum,
otomatis memakai data lokal (`src/data/recipes.js`) sehinga app tetap jalan.

## Langkah

1. **Buat project** di https://supabase.com → New project (tunggu beberapa menit).

2. **Buat tabel + isi data**
   - Buka **SQL Editor** → New query.
   - Jalankan isi file [`schema.sql`](./schema.sql) (membuat tabel `recipes` + RLS baca publik).
   - Lalu jalankan isi file [`seed.sql`](./seed.sql) (mengisi 30 resep).

3. **Ambil kredensial**
   - Project Settings → **API**.
   - Salin **Project URL** dan **anon public** key (JANGAN `service_role`).

4. **Isi environment di proyek**
   - Salin `.env.example` menjadi `.env` di root proyek.
   - Isi:
     ```
     VITE_SUPABASE_URL=https://xxxx.supabase.co
     VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
     ```
   - `.env` sudah di-`.gitignore` (tidak ikut ter-commit).

5. **Restart dev server** (`Ctrl+C` lalu `npm run dev`) — perubahan `.env` butuh restart.
   Sekarang resep diambil dari Supabase. Edit data cukup lewat dashboard Supabase.

## Catatan keamanan

- anon key memang untuk dipakai di sisi browser; keamanan diatur oleh **RLS**.
- Skema ini hanya memberi akses **baca** publik. Untuk menambah/mengubah resep,
  lakukan lewat dashboard Supabase (atau buat policy & autentikasi sesuai kebutuhan).
