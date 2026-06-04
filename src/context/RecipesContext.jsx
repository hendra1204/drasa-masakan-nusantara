import { createContext, useEffect, useMemo, useState } from 'react'
import { recipes as localRecipes } from '../data/recipes.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

export const RecipesContext = createContext(null)

// Petakan baris DB (snake_case) ke bentuk yang dipakai aplikasi (camelCase).
function mapRow(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    image: row.image,
    rating: Number(row.rating) || 0,
    cookTime: row.cook_time ?? 0,
    description: row.description ?? '',
    ingredients: row.ingredients ?? [],
    steps: row.steps ?? [],
    tips: row.tips ?? [],
  }
}

export function RecipesProvider({ children }) {
  // Tanpa Supabase → langsung pakai data lokal (loading selesai).
  const [recipes, setRecipes] = useState(isSupabaseConfigured ? [] : localRecipes)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true

    ;(async () => {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .order('name', { ascending: true })

      if (!active) return

      if (error || !data?.length) {
        // Gagal / kosong → fallback ke data lokal agar app tetap berisi.
        if (error) setError(error.message)
        setRecipes(localRecipes)
      } else {
        setRecipes(data.map(mapRow))
      }
      setLoading(false)
    })()

    return () => {
      active = false
    }
  }, [])

  const value = useMemo(() => {
    const search = (query) => {
      const q = query.trim().toLowerCase()
      if (!q) return recipes
      return recipes.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.item.toLowerCase().includes(q)),
      )
    }

    return {
      recipes,
      loading,
      error,
      getRecipeById: (id) => recipes.find((r) => r.id === id),
      getRecipesByCategory: (categoryId) =>
        recipes.filter((r) => r.category === categoryId),
      searchRecipes: search,
    }
  }, [recipes, loading, error])

  return (
    <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>
  )
}
