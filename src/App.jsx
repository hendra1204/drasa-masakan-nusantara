import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import RecipeDetailPage from './pages/RecipeDetailPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'

export default function App() {
  const location = useLocation()

  return (
    <Layout>
      {/* Transisi halaman: motion.div di-key oleh pathname sehingga setiap
          halaman fade-in saat mount. Tanpa AnimatePresence "wait" agar
          halaman baru langsung muncul (navigasi tidak pernah ter-blokir). */}
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/kategori/:categoryId" element={<CategoryPage />} />
          <Route path="/resep/:recipeId" element={<RecipeDetailPage />} />
          <Route path="/favorit" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </Layout>
  )
}
