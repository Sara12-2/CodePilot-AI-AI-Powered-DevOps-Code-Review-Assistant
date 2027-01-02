import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { FolderGit2, GitPullRequest, LayoutGrid, MessagesSquare, Search, Settings } from 'lucide-react'
import { reviews } from '../data/demo'

const commands = [
  { label: 'Dashboard', hint: 'Page', to: '/', icon: LayoutGrid },
  ...reviews.map((r) => ({ label: r.title, hint: `${r.repo} #${r.number}`, to: `/reviews/${r.id}`, icon: GitPullRequest })),
  { label: 'Repositories', hint: 'Page', to: '/repositories', icon: FolderGit2 },
  { label: 'Ask the code', hint: 'Page', to: '/ask', icon: MessagesSquare },
  { label: 'Settings', hint: 'Page', to: '/settings', icon: Settings },
]

export default function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const results = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => { if (open) { setQuery(''); setActive(0) } }, [open])

  const go = (to: string) => { navigate(to); onClose() }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-ink/50 p-4 backdrop-blur-sm" onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => e.stopPropagation()}
            initial={{ y: -16, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -8, scale: 0.98 }}
            className="mx-auto mt-[12vh] max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={18} className="text-muted" />
              <input autoFocus aria-label="Search reviews and pages" placeholder="Search reviews and pages" value={query}
                className="w-full py-4 outline-none"
                onChange={(e) => { setQuery(e.target.value); setActive(0) }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose()
                  if (e.key === 'Tab') e.preventDefault()
                  if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
                  if (e.key === 'Enter' && results[active]) go(results[active].to)
                }} />
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {results.map(({ label, hint, to, icon: Icon }, i) => (
                <li key={to}>
                  <button onClick={() => go(to)} onMouseEnter={() => setActive(i)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ${i === active ? 'bg-brand text-white' : ''}`}>
                    <Icon size={17} />
                    <span className="flex-1 truncate">{label}</span>
                    <span className="text-sm opacity-70">{hint}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="p-4 text-muted">Nothing matches. Try a repository name.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
