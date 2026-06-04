# 🍲 Masakan Nusantara

Aplikasi web resep masakan Nusantara Indonesia — clean, elegan, dan modern.
Jelajahi resep berdasarkan kategori, cari resep, simpan favorit, dan baca detail
lengkap dengan bahan, langkah memasak, dan tips.

> _Cita Rasa Nusantara Dalam Satu Aplikasi_

## ✨ Fitur

- **Beranda** dengan hero, slogan, dan resep populer
- **Kategori**: Nasi, Daging, Kuah, Goreng, Rebusan, Dessert (≈30 resep)
- **Detail resep**: foto, rating, waktu masak, bahan, langkah, tips, video
- **Pencarian realtime** berdasarkan nama & bahan
- **Favorit** tersimpan di `localStorage`
- **Dark mode** dengan transisi halus, tersimpan di `localStorage`
- **Responsif penuh**: sidebar (desktop) → drawer + bottom nav (mobile)
- **Animasi** transisi halaman, hover card, dan stagger grid (Framer Motion)

## 🛠️ Tech Stack

- **React 18** (functional components + hooks)
- **Vite** (build tool)
- **Tailwind CSS** (`darkMode: 'class'`, custom design token)
- **lucide-react** (ikon) · **Framer Motion** (animasi)
- **react-router-dom** (routing)
- State: **React Context + hooks** · Data: dummy lokal (tanpa backend)
- Font: **Poppins** (heading) + **Inter** (body) via Google Fonts

## 🚀 Menjalankan

```bash
npm install      # pasang dependency
npm run dev      # jalankan dev server (http://localhost:5173)
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

## 📁 Struktur Folder

```
src/
├── components/
│   ├── layout/        # Sidebar, Layout, MobileNav
│   ├── ui/            # SearchBar, RecipeCard, CategoryItem, FavoriteButton,
│   │                  # Rating, Badge, ThemeToggle, FoodImage
│   └── recipe/        # RecipeGrid, RecipeDetail, IngredientList, StepList, TipsBox
├── pages/             # HomePage, CategoryPage, RecipeDetailPage, FavoritesPage
├── context/           # ThemeContext, FavoriteContext
├── hooks/             # useTheme, useFavorites
├── data/              # categories.js, recipes.js
├── App.jsx            # routing + transisi halaman
└── main.jsx           # entry + provider
```

## 🎨 Design Token (tailwind.config.js)

| Token              | Warna     | Pemakaian              |
| ------------------ | --------- | ---------------------- |
| `nusa-cream`       | `#FAF6EF` | Latar utama (light)    |
| `nusa-green`       | `#3F6B43` | Primary (hijau daun)   |
| `nusa-green-soft`  | `#5C8A5F` | Aksen hijau            |
| `nusa-wood`        | `#7B5237` | Coklat kayu            |
| `nusa-spice`       | `#E08A3C` | Accent / CTA (orange)  |
| `nusa-ink`         | `#2C2A26` | Teks gelap             |
| `nusa-night`       | `#1C1A17` | Background dark        |
| `nusa-surface`     | `#26231F` | Surface dark           |
| `nusa-mist`        | `#F1EBDD` | Teks terang (dark)     |

Font: `font-heading` (Poppins), `font-body` (Inter).
