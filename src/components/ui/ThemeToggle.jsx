import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme.js'

// Toggle dark / light mode dengan animasi ikon halus.
export default function ThemeToggle({ withLabel = true }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  // Versi ringkas (tanpa label) untuk bottom nav mobile.
  if (!withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
        className="flex flex-col items-center gap-1 py-1.5 text-xs font-medium"
      >
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </motion.span>
        Tema
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-nusa-ink/80 transition-colors hover:bg-nusa-green/10 dark:text-nusa-mist/80 dark:hover:bg-white/10"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="grid h-9 w-9 place-items-center rounded-lg bg-nusa-spice/15 text-nusa-spice"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </motion.span>
      <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
    </button>
  )
}
