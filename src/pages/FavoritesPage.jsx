import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Heart, HeartOff } from 'lucide-react'
import RecipeGrid from '../components/recipe/RecipeGrid.jsx'
import { useFavorites } from '../hooks/useFavorites.js'
import { useRecipes } from '../hooks/useRecipes.js'

// Halaman daftar resep favorit yang tersimpan.
export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const { recipes } = useRecipes()

  const favoriteRecipes = useMemo(
    () => recipes.filter((r) => favorites.includes(r.id)),
    [favorites, recipes],
  )

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="flex items-center gap-3 font-heading text-3xl font-bold">
          <Heart className="fill-red-500 text-red-500" size={28} />
          Resep Favorit
        </h1>
        <p className="text-nusa-ink/80 dark:text-nusa-mist/80">
          {favoriteRecipes.length} resep tersimpan. Ketuk ikon hati pada resep
          untuk menambah atau menghapus.
        </p>
      </header>

      {favoriteRecipes.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-nusa-ink/15 py-20 text-center dark:border-white/15">
          <HeartOff size={44} className="text-nusa-ink/30 dark:text-nusa-mist/30" />
          <div>
            <p className="font-heading text-lg font-semibold">
              Belum ada favorit
            </p>
            <p className="mt-1 text-sm text-nusa-ink/70 dark:text-nusa-mist/70">
              Jelajahi resep dan simpan yang kamu sukai di sini.
            </p>
          </div>
          <Link
            to="/"
            className="rounded-xl bg-nusa-green px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-nusa-green-soft"
          >
            Jelajahi Resep
          </Link>
        </div>
      ) : (
        <RecipeGrid recipes={favoriteRecipes} />
      )}
    </div>
  )
}
