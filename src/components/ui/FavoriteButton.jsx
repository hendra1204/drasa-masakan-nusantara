import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFavorites } from '../../hooks/useFavorites.js'

// Tombol hati untuk menandai/melepas favorit sebuah resep.
export default function FavoriteButton({ recipeId, size = 18, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(recipeId)

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.8 }}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(recipeId)
      }}
      aria-label={active ? 'Hapus dari favorit' : 'Tambah ke favorit'}
      aria-pressed={active}
      className={`grid place-items-center rounded-full bg-white/90 p-2 shadow-soft backdrop-blur transition-colors hover:bg-white dark:bg-nusa-surface/90 dark:hover:bg-nusa-surface ${className}`}
    >
      <Heart
        size={size}
        className={
          active
            ? 'fill-red-500 text-red-500'
            : 'text-nusa-ink/50 dark:text-nusa-mist/60'
        }
      />
    </motion.button>
  )
}
