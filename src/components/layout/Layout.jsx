import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Sidebar from './Sidebar.jsx'
import MobileNav from './MobileNav.jsx'

// Kerangka aplikasi: sidebar (desktop) / drawer + bottom nav (mobile) + area konten.
// Animasi transisi antar halaman ditangani di App (membungkus <Routes>) agar
// AnimatePresence punya kontrol penuh atas exit/enter dalam satu komponen.
export default function Layout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-screen bg-nusa-cream text-nusa-ink transition-colors dark:bg-nusa-night dark:text-nusa-mist">
      {/* Sidebar fixed (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-nusa-ink/10 bg-nusa-cream/80 backdrop-blur-sm dark:border-white/10 dark:bg-nusa-surface/60 lg:block">
        <Sidebar />
      </aside>

      {/* Top bar mobile */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-nusa-ink/10 bg-nusa-cream/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-nusa-night/90 lg:hidden">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo-drasa.svg"
            alt="d'Rasa"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="font-brand text-xl font-extrabold text-nusa-ink dark:text-nusa-mist">
            d&rsquo;Rasa
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Buka menu"
          className="rounded-lg p-2 text-nusa-ink/70 transition hover:bg-nusa-green/10 dark:text-nusa-mist/70 dark:hover:bg-white/10"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Drawer mobile */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-nusa-cream shadow-lift dark:bg-nusa-surface lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu"
                className="absolute right-3 top-4 z-10 rounded-lg p-2 text-nusa-ink/60 transition hover:bg-nusa-ink/5 dark:text-nusa-mist/60 dark:hover:bg-white/10"
              >
                <X size={20} />
              </button>
              <Sidebar onNavigate={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Area konten — transisi halaman dianimasikan oleh App */}
      <main className="min-h-screen pb-24 lg:ml-[260px] lg:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </div>
      </main>

      {/* Bottom nav mobile */}
      <MobileNav />
    </div>
  )
}
