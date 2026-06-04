import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Beef, Cake, CookingPot, Flame, IceCream, Soup, Wheat } from 'lucide-react'

// Pemetaan nama ikon (string di data) ke komponen lucide-react.
const iconMap = { Wheat, Beef, Soup, Flame, CookingPot, IceCream, Cake }

// Satu baris menu kategori di sidebar, dengan state aktif + bar indikator kiri.
export default function CategoryItem({ category, onNavigate }) {
  const Icon = iconMap[category.icon] ?? Soup

  return (
    <NavLink
      to={`/kategori/${category.id}`}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
          isActive
            ? 'bg-nusa-green/12 text-nusa-green dark:bg-nusa-green-soft/20 dark:text-nusa-green-soft'
            : 'text-nusa-ink/80 hover:translate-x-0.5 hover:bg-nusa-green/8 hover:text-nusa-green dark:text-nusa-mist/80 dark:hover:bg-white/10 dark:hover:text-nusa-mist'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="category-indicator"
              className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-nusa-spice"
            />
          )}
          <Icon size={18} className="shrink-0" />
          <span>{category.name}</span>
        </>
      )}
    </NavLink>
  )
}
