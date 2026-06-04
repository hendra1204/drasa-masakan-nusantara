// Label kecil untuk kategori / status. Variasi warna lewat prop `variant`.
const variants = {
  green: 'bg-nusa-green/10 text-nusa-green dark:bg-nusa-green-soft/20 dark:text-nusa-green-soft',
  spice: 'bg-nusa-spice/15 text-nusa-spice',
  wood: 'bg-nusa-wood/10 text-nusa-wood dark:text-amber-300/90',
  neutral:
    'bg-nusa-ink/5 text-nusa-ink/85 dark:bg-white/10 dark:text-nusa-mist/85',
}

export default function Badge({ children, variant = 'green', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
