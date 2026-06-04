import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'

// Gambar makanan dengan fallback gradient elegan bila URL gagal dimuat (offline).
export default function FoodImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        className={`grid place-items-center bg-gradient-to-br from-nusa-green/25 via-nusa-cream to-nusa-spice/25 dark:from-nusa-green/30 dark:via-nusa-surface dark:to-nusa-spice/20 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="text-nusa-green/40 dark:text-nusa-green-soft/50" size={40} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
