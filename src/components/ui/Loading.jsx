import { Loader2 } from 'lucide-react'

// Indikator memuat sederhana (dipakai saat menunggu data dari Supabase).
export default function Loading({ label = 'Memuat resep...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-nusa-ink/70 dark:text-nusa-mist/70">
      <Loader2 size={32} className="animate-spin text-nusa-green dark:text-nusa-green-soft" />
      <p className="text-sm">{label}</p>
    </div>
  )
}
