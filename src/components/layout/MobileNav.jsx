import { NavLink } from 'react-router-dom'
import { Heart, Home, UtensilsCrossed } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle.jsx'

// Bottom navigation untuk layar mobile.
const items = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/kategori/nasi', label: 'Resep', icon: UtensilsCrossed, end: false },
  { to: '/favorit', label: 'Favorit', icon: Heart, end: false },
]

export default function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-nusa-ink/10 bg-white/95 px-2 py-2 backdrop-blur dark:border-white/10 dark:bg-nusa-surface/95 lg:hidden">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? 'text-nusa-green dark:text-nusa-green-soft'
                : 'text-nusa-ink/70 dark:text-nusa-mist/70'
            }`
          }
        >
          <Icon size={20} />
          {label}
        </NavLink>
      ))}
      <div className="flex flex-1 flex-col items-center text-nusa-ink/70 dark:text-nusa-mist/70">
        <ThemeToggle withLabel={false} />
      </div>
    </nav>
  )
}
