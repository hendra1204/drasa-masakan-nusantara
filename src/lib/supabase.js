import { createClient } from '@supabase/supabase-js'

// Kredensial dibaca dari environment (file .env). JANGAN hardcode di sini.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// True bila kedua kredensial tersedia. Dipakai untuk fallback ke data lokal
// saat Supabase belum dikonfigurasi.
export const isSupabaseConfigured = Boolean(url && anonKey)

// Client hanya dibuat bila terkonfigurasi; jika tidak, null (pakai data lokal).
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null
