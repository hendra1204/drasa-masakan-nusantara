import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChefHat,
  CookingPot,
  Flame,
  Soup,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react'
import SearchBar from '../components/ui/SearchBar.jsx'
import RecipeGrid from '../components/recipe/RecipeGrid.jsx'
import { useRecipes } from '../hooks/useRecipes.js'

// Ikon peralatan memasak untuk dekorasi di bawah hero.
const tools = [
  { Icon: ChefHat, label: 'Topi koki' },
  { Icon: CookingPot, label: 'Panci' },
  { Icon: Utensils, label: 'Sendok garpu' },
  { Icon: Soup, label: 'Mangkuk sup' },
  { Icon: Flame, label: 'Kompor' },
  { Icon: UtensilsCrossed, label: 'Peralatan makan' },
]

// Beranda: hero logo + slogan (center vertikal) dan search global.
export default function HomePage() {
  const [query, setQuery] = useState('')
  const { recipes, searchRecipes } = useRecipes()

  const results = useMemo(
    () => searchRecipes(query),
    [query, searchRecipes],
  )
  const isSearching = query.trim().length > 0

  return (
    <div className="space-y-8">
      {/* Search bar di bagian atas */}
      <div className="mx-auto max-w-2xl">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {isSearching ? (
        <section>
          <h2 className="mb-5 font-heading text-xl font-semibold">
            Hasil pencarian untuk &ldquo;{query}&rdquo;
          </h2>
          <RecipeGrid
            recipes={results}
            emptyMessage="Tidak ada resep yang cocok. Coba kata kunci lain."
          />
        </section>
      ) : (
        /* Hero — dipusatkan secara vertikal di ruang yang tersedia */
        <div className="flex min-h-[68vh] flex-col items-center justify-center gap-10">
          <section className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-nusa-green/10 bg-gradient-to-br from-nusa-green/10 via-nusa-cream to-nusa-spice/10 px-6 py-16 text-center dark:border-white/10 dark:from-nusa-green/15 dark:via-nusa-surface dark:to-nusa-spice/10 sm:py-20">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              src="/logo-drasa.svg"
              alt="d'Rasa"
              className="mx-auto h-28 w-28 object-contain sm:h-32 sm:w-32"
            />

            {/* Wordmark brand */}
            <motion.p
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="mt-3 font-brand text-3xl font-extrabold tracking-tight text-nusa-ink dark:text-nusa-mist sm:text-4xl"
            >
              d&rsquo;Rasa
            </motion.p>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mt-6 font-heading text-3xl font-extrabold text-nusa-green dark:text-nusa-green-soft sm:text-5xl"
            >
              Masakan Nusantara
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-3 max-w-xl text-base text-nusa-ink/80 dark:text-nusa-mist/80 sm:text-lg"
            >
              Cita Rasa Nusantara Dalam Satu Aplikasi
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-nusa-wood shadow-soft backdrop-blur dark:bg-white/10 dark:text-amber-300/90"
            >
              <Sparkles size={16} />
              {recipes.length || 30}+ resep autentik dari seluruh negeri
            </motion.div>
          </section>

          {/* Logo peralatan memasak */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {tools.map(({ Icon, label }, i) => (
              <motion.span
                key={label}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                aria-label={label}
                role="img"
                className="grid h-16 w-16 place-items-center rounded-2xl bg-white/70 text-nusa-green shadow-soft backdrop-blur dark:bg-white/10 dark:text-nusa-green-soft sm:h-[4.5rem] sm:w-[4.5rem]"
              >
                <Icon size={28} strokeWidth={1.75} />
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
