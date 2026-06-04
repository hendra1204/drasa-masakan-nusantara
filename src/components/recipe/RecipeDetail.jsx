import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, UtensilsCrossed } from 'lucide-react'
import Badge from '../ui/Badge.jsx'
import Rating from '../ui/Rating.jsx'
import FavoriteButton from '../ui/FavoriteButton.jsx'
import FoodImage from '../ui/FoodImage.jsx'
import IngredientList from './IngredientList.jsx'
import StepList from './StepList.jsx'
import TipsBox from './TipsBox.jsx'
import { getCategoryById } from '../../data/categories.js'

// Tampilan lengkap detail sebuah resep.
export default function RecipeDetail({ recipe }) {
  const navigate = useNavigate()
  const category = getCategoryById(recipe.category)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-4xl"
    >
      {/* Tombol kembali */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-5 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-nusa-ink/70 transition hover:bg-nusa-green/10 hover:text-nusa-green dark:text-nusa-mist/70 dark:hover:bg-white/10"
      >
        <ArrowLeft size={18} />
        Kembali
      </button>

      {/* Foto besar */}
      <div className="relative overflow-hidden rounded-2xl shadow-soft">
        <FoodImage
          src={recipe.image}
          alt={recipe.name}
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <FavoriteButton
          recipeId={recipe.id}
          size={22}
          className="absolute right-4 top-4"
        />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          {category && (
            <Link to={`/kategori/${category.id}`}>
              <Badge variant="spice">{category.name}</Badge>
            </Link>
          )}
          <h1 className="mt-2 font-heading text-2xl font-bold text-white drop-shadow sm:text-3xl">
            {recipe.name}
          </h1>
        </div>
      </div>

      {/* Meta info */}
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <Rating value={recipe.rating} />
        <span className="flex items-center gap-1.5 text-sm text-nusa-ink/80 dark:text-nusa-mist/80">
          <Clock size={16} />
          {recipe.cookTime} menit
        </span>
        <span className="flex items-center gap-1.5 text-sm text-nusa-ink/80 dark:text-nusa-mist/80">
          <UtensilsCrossed size={16} />
          {recipe.ingredients.length} bahan
        </span>
      </div>

      {/* Deskripsi */}
      <p className="mt-4 leading-relaxed text-nusa-ink dark:text-nusa-mist">
        {recipe.description}
      </p>

      {/* Konten dua kolom: bahan + langkah */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section>
          <h2 className="mb-4 font-heading text-xl font-semibold text-nusa-ink dark:text-nusa-mist">
            Bahan-Bahan
          </h2>
          <IngredientList ingredients={recipe.ingredients} />
        </section>

        <section>
          <h2 className="mb-4 font-heading text-xl font-semibold text-nusa-ink dark:text-nusa-mist">
            Langkah Memasak
          </h2>
          <StepList steps={recipe.steps} />
        </section>
      </div>

      {/* Tips */}
      <div className="mt-8">
        <TipsBox tips={recipe.tips} />
      </div>
    </motion.div>
  )
}
