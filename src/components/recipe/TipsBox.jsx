import { Lightbulb } from 'lucide-react'

// Kotak tips memasak dengan warna aksen orange rempah.
export default function TipsBox({ tips }) {
  if (!tips?.length) return null

  return (
    <div className="rounded-2xl border border-nusa-spice/30 bg-nusa-spice/10 p-5">
      <h3 className="mb-3 flex items-center gap-2 font-heading text-base font-semibold text-nusa-spice">
        <Lightbulb size={18} />
        Tips Memasak
      </h3>
      <ul className="space-y-2">
        {tips.map((tip, i) => (
          <li
            key={i}
            className="flex gap-2 text-sm leading-relaxed text-nusa-ink dark:text-nusa-mist"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-nusa-spice" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  )
}
