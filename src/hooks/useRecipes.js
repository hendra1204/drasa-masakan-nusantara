import { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext.jsx'

// Hook akses data resep (Supabase atau fallback lokal).
export function useRecipes() {
  const ctx = useContext(RecipesContext)
  if (!ctx) throw new Error('useRecipes harus dipakai di dalam RecipesProvider')
  return ctx
}
