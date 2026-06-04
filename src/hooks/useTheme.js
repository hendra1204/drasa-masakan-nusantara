import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext.jsx'

// Hook akses tema; melempar error jika dipakai di luar ThemeProvider.
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme harus dipakai di dalam ThemeProvider')
  return ctx
}
