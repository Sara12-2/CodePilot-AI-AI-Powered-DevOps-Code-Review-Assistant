import { useState } from 'react'
import { motion } from 'motion/react'

const options = [
  { key: 'security', label: 'Security checks', text: 'Run Semgrep on changed files.' },
  { key: 'quality', label: 'Code quality checks', text: 'Run ESLint on changed files.' },
  { key: 'comments', label: 'Comment on GitHub', text: 'Add findings to the pull request.' },
]

export default function Settings() {
  const [on, setOn] = useState<Record<string, boolean>>({ security: true, quality: true, comments: true })
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold">Settings</h1>
      <p className="mt-1 text-muted">Changes last until you reload. Connect the backend to save them.</p>
      <ul className="mt-8 border-t-2 border-ink">
        {options.map((o) => (
          <li key={o.key} className="flex items-center justify-between gap-6 border-b border-line py-5">
            <div>
              <p className="font-display text-xl font-semibold">{o.label}</p>
              <p className="text-muted">{o.text}</p>
            </div>
            <button role="switch" aria-checked={on[o.key]} aria-label={o.label} onClick={() => setOn({ ...on, [o.key]: !on[o.key] })}
              className={`flex h-7 w-12 shrink-0 rounded-full p-1 transition-colors ${on[o.key] ? 'justify-end bg-cobalt' : 'justify-start bg-muted/50'}`}>
              <motion.span layout transition={{ type: 'spring', stiffness: 600, damping: 35 }} className="size-5 rounded-full bg-white" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
