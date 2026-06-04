import { Search, X } from 'lucide-react'

// Input pencarian terkontrol. Menerima `value` dan `onChange` dari parent.
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Cari resep atau bahan...',
}) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-nusa-ink/40 dark:text-nusa-mist/40"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Cari resep"
        className="w-full rounded-xl border border-nusa-ink/10 bg-white py-3 pl-11 pr-10 text-sm text-nusa-ink shadow-soft outline-none transition focus:border-nusa-green focus:ring-2 focus:ring-nusa-green/20 dark:border-white/10 dark:bg-nusa-surface dark:text-nusa-mist dark:focus:border-nusa-green-soft"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Hapus pencarian"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-nusa-ink/40 transition hover:bg-nusa-ink/5 dark:text-nusa-mist/50 dark:hover:bg-white/10"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
