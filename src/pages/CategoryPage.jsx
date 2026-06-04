import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SearchBar from '../components/ui/SearchBar.jsx'
import RecipeGrid from '../components/recipe/RecipeGrid.jsx'
import Badge from '../components/ui/Badge.jsx'
import Loading from '../components/ui/Loading.jsx'
import { getCategoryById } from '../data/categories.js'
import { useRecipes } from '../hooks/useRecipes.js'

// Halaman daftar resep berdasarkan kategori, dengan pencarian dalam kategori.
export default function CategoryPage() {
  const { categoryId } = useParams()
  const [query, setQuery] = useState('')
  const { getRecipesByCategory, loading } = useRecipes()

  const category = getCategoryById(categoryId)
  const recipes = useMemo(
    () => getRecipesByCategory(categoryId),
    [categoryId, getRecipesByCategory],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return recipes
    return recipes.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.item.toLowerCase().includes(q)),
    )
  }, [recipes, query])

  if (!category) {
    return (
      <div className="py-20 text-center">
        <p className="text-nusa-ink/75 dark:text-nusa-mist/75">
          Kategori tidak ditemukan.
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

  return (
    <div className="space-y-6">
      {/* Header kategori */}
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-3xl font-bold">{category.name}</h1>
          <Badge variant="green">{recipes.length} resep</Badge>
        </div>
        <p className="max-w-2xl text-nusa-ink/90 dark:text-nusa-mist/90">
          {category.description}
        </p>
      </header>

      {/* Pencarian dalam kategori */}
      <div className="max-w-md">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={`Cari di ${category.name.toLowerCase()}...`}
        />
      </div>

      {loading ? (
        <Loading />
      ) : (
        <RecipeGrid
          recipes={filtered}
          emptyMessage="Tidak ada resep yang cocok di kategori ini."
        />
      )}
    </div>
  )
}
