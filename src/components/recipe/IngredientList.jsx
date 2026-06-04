import { Check } from 'lucide-react'

// Daftar bahan dengan nama bahan + jumlah/satuan, rapi dua kolom di kanan.
export default function IngredientList({ ingredients }) {
  return (
    <ul className="space-y-2.5">
      {ingredients.map((ing, i) => (
        <li
          key={i}
          className="flex items-center justify-between gap-4 rounded-xl bg-nusa-cream px-4 py-3 dark:bg-white/5"
        >
          <span className="flex items-center gap-3 text-sm text-nusa-ink dark:text-nusa-mist">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-nusa-green/15 text-nusa-green dark:bg-nusa-green-soft/20 dark:text-nusa-green-soft">
              <Check size={12} strokeWidth={3} />
            </span>
            {ing.item}
          </span>
          <span className="shrink-0 text-sm font-semibold text-nusa-wood dark:text-amber-300/90">
            {ing.amount}
          </span>
        </li>
      ))}
    </ul>
  )
}
