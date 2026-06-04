// Langkah memasak bernomor, jelas dan mudah diikuti.
export default function StepList({ steps }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-nusa-green font-heading text-sm font-bold text-white">
            {i + 1}
          </span>
          <p className="pt-1 text-sm leading-relaxed text-nusa-ink dark:text-nusa-mist">
            {step}
          </p>
        </li>
      ))}
    </ol>
  )
}
