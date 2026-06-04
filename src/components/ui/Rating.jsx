import { Star } from 'lucide-react'

// Menampilkan rating bintang (0–5). `size` mengatur ukuran ikon dalam px.
export default function Rating({ value = 0, size = 16, showValue = true }) {
  const rounded = Math.round(value)
  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Rating ${value} dari 5`}
    >
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={
              i < rounded
                ? 'fill-nusa-spice text-nusa-spice'
                : 'text-nusa-ink/20 dark:text-white/20'
            }
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-nusa-ink/80 dark:text-nusa-mist/80">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  )
}
