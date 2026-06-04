import { useContext } from 'react'
import { FavoriteContext } from '../context/FavoriteContext.jsx'

// Hook akses daftar favorit; melempar error jika di luar FavoriteProvider.
export function useFavorites() {
  const ctx = useContext(FavoriteContext)
  if (!ctx) throw new Error('useFavorites harus dipakai di dalam FavoriteProvider')
  return ctx
}
