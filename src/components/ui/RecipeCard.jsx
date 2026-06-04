import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import Rating from './Rating.jsx'
import FavoriteButton from './FavoriteButton.jsx'
import FoodImage from './FoodImage.jsx'
import { getCategoryById } from '../../data/categories.js'

// Kartu resep untuk grid. Animasi muncul + hover lift via Framer Motion.
export default function RecipeCard({ recipe }) {
  const category = getCategoryById(recipe.category)

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-lift dark:bg-nusa-surface"
    >
      <Link to={`/resep/${recipe.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <FoodImage
            src={recipe.image}
            alt={recipe.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* gradient halus agar badge & teks terbaca */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          {category && (
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-nusa-green backdrop-blur dark:bg-nusa-night/80 dark:text-nusa-green-soft">
              {category.name}
            </span>
          )}
          <FavoriteButton recipeId={recipe.id} className="absolute right-3 top-3" />
        </div>

        <div className="space-y-3 p-4">
          <h3 className="line-clamp-1 font-heading text-lg font-semibold text-nusa-ink dark:text-nusa-mist">
            {recipe.name}
          </h3>
          <p className="line-clamp-2 text-sm text-nusa-ink/85 dark:text-nusa-mist/85">
            {recipe.description}
          </p>

          <div className="flex items-center justify-between pt-1">
            <Rating value={recipe.rating} size={15} />
            <span className="flex items-center gap-1.5 text-sm text-nusa-ink/70 dark:text-nusa-mist/70">
              <Clock size={15} />
              {recipe.cookTime} mnt
            </span>
          </div>

          <span className="block w-full rounded-xl bg-nusa-green py-2.5 text-center text-sm font-semibold text-white transition-colors group-hover:bg-nusa-green-soft">
            Lihat Resep
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
