import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import RecipeDetail from '../components/recipe/RecipeDetail.jsx'
import Loading from '../components/ui/Loading.jsx'
import { useRecipes } from '../hooks/useRecipes.js'

// Halaman detail satu resep.
export default function RecipeDetailPage() {
  const { recipeId } = useParams()
  const { getRecipeById, loading } = useRecipes()
  const recipe = getRecipeById(recipeId)

  // Scroll ke atas saat berpindah resep.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [recipeId])

  // Saat data masih dimuat dari Supabase, tampilkan loading (bukan "tidak ada").
  if (loading) return <Loading />

  if (!recipe) {
    return (
      <div className="py-20 text-center">
        <p className="text-nusa-ink/75 dark:text-nusa-mist/75">
          Resep tidak ditemukan.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 text-nusa-green hover:underline dark:text-nusa-green-soft"
        >
          <ArrowLeft size={16} /> Kembali ke beranda
        </Link>
      </div>
    )
  }

  return <RecipeDetail recipe={recipe} />
}
