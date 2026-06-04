import { motion } from 'framer-motion'
import { SearchX } from 'lucide-react'
import RecipeCard from '../ui/RecipeCard.jsx'

// Grid responsif berisi RecipeCard dengan animasi stagger saat muncul.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
}

export default function RecipeGrid({ recipes, emptyMessage = 'Resep tidak ditemukan.' }) {
  if (!recipes.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-nusa-ink/15 py-20 text-center dark:border-white/15">
        <SearchX size={40} className="text-nusa-ink/30 dark:text-nusa-mist/30" />
        <p className="text-nusa-ink/75 dark:text-nusa-mist/75">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
    >
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </motion.div>
  )
}
