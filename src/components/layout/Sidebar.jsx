import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { categories } from '../../data/categories.js'
import CategoryItem from '../ui/CategoryItem.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'

// Sidebar kiri (desktop). `onNavigate` dipakai untuk menutup drawer di mobile.
export default function Sidebar({ onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <Link
        to="/"
        onClick={onNavigate}
        className="flex items-center gap-3 px-3 py-5"
      >
        <img
          src="/logo-drasa.svg"
          alt="d'Rasa"
          className="h-11 w-11 shrink-0 object-contain"
        />
        <span className="leading-tight">
          <span className="block font-brand text-xl font-extrabold text-nusa-ink dark:text-nusa-mist">
            d&rsquo;Rasa
          </span>
          <span className="block text-xs font-medium text-nusa-ink/65 dark:text-nusa-mist/65">
            Resep Nusantara
          </span>
        </span>
      </Link>

      {/* Menu kategori */}
      <nav className="mt-2 flex-1 space-y-1 overflow-y-auto px-3 scrollbar-soft">
        <p className="px-3 pb-2 pt-3 text-xs font-semibold uppercase tracking-wider text-nusa-ink/55 dark:text-nusa-mist/55">
          Kategori
        </p>
        {categories.map((cat) => (
          <CategoryItem key={cat.id} category={cat} onNavigate={onNavigate} />
        ))}
      </nav>

      {/* Bagian bawah: Favorit + dark mode */}
      <div className="space-y-1 border-t border-nusa-ink/10 px-3 py-3 dark:border-white/10">
        <NavLink
          to="/favorit"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-nusa-spice/15 text-nusa-spice'
                : 'text-nusa-ink/80 hover:bg-nusa-spice/10 hover:text-nusa-spice dark:text-nusa-mist/80 dark:hover:bg-white/10'
            }`
          }
        >
          <Heart size={18} />
          Favorit
        </NavLink>
        <ThemeToggle />
      </div>
    </div>
  )
}
