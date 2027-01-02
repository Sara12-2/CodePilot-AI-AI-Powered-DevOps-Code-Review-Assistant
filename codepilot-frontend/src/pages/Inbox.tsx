import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, CircleCheck, CircleX, LoaderCircle, Search } from 'lucide-react'
import { reviews } from '../data/demo'
import { severity } from '../lib/severity'
import type { Severity } from '../data/types'

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'attention', label: 'Needs attention' },
  { value: 'running', label: 'Reviewing' },
]
const levels: Severity[] = ['critical', 'warning', 'info']

export default function Inbox() {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const all = reviews.flatMap((r) => r.findings)
  const items = reviews.filter((r) =>
    `${r.title} ${r.repo}`.toLowerCase().includes(query.toLowerCase()) &&
    (tab === 'all' || (tab === 'running' ? r.status === 'running' : r.status === 'failed' || r.findings.some((f) => f.severity !== 'info'))))

  return (
    <>
      <h1 className="text-4xl font-bold">{all.length} findings are waiting for you</h1>
      <div className="mt-5 flex h-3 max-w-2xl gap-1" aria-hidden>
        {levels.map((l, i) => (
          <motion.span key={l} className={`rounded-full ${severity[l].bg}`} style={{ flexGrow: all.filter((f) => f.severity === l).length, flexBasis: 0, originX: 0 }}
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: 'easeOut' }} />
        ))}
      </div>
      <ul className="mt-2 flex gap-5 text-sm text-muted">
        {levels.map((l) => <li key={l} className="flex items-center gap-2"><span className={`size-2 rounded-full ${severity[l].bg}`} />{all.filter((f) => f.severity === l).length} {severity[l].label.toLowerCase()}</li>)}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg bg-white p-1">
          {tabs.map((t) => (
            <button key={t.value} aria-pressed={tab === t.value} onClick={() => setTab(t.value)} className={`relative rounded-md px-3 py-1.5 text-sm font-medium ${tab === t.value ? 'text-white' : 'text-muted'}`}>
              {tab === t.value && <motion.span layoutId="tab" className="absolute inset-0 rounded-md bg-cobalt" />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <label className="ml-auto flex items-center gap-2 border-b-2 border-line focus-within:border-cobalt">
          <Search size={16} className="text-muted" />
          <input className="bg-transparent py-1.5 outline-none" placeholder="Filter pull requests" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <ul className="mt-4 border-t-2 border-ink">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((r) => (
            <motion.li key={r.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -24 }} className="border-b border-line">
              <Link to={`/reviews/${r.id}`} className="group flex flex-wrap items-center gap-x-6 gap-y-2 px-2 py-5 transition-colors hover:bg-white">
                <span className="w-12 font-mono text-sm text-muted">#{r.number}</span>
                <span className="min-w-52 flex-1">
                  <span className="block font-display text-xl font-semibold group-hover:text-cobalt">{r.title}</span>
                  <span className="text-sm text-muted">{r.repo}, by {r.author}, {r.updated}</span>
                </span>
                {r.status === 'running' && <span className="flex items-center gap-2 text-sm text-cobalt"><LoaderCircle size={16} className="motion-safe:animate-spin" />Reviewing</span>}
                {r.status === 'failed' && <span className="flex items-center gap-2 text-sm text-critical"><CircleX size={16} />Review failed</span>}
                {r.status === 'completed' && (
                  <span className="flex items-center gap-3">
                    {r.findings.map((f) => {
                      const { icon: Icon, text, label } = severity[f.severity]
                      return <span key={f.id} title={`${label}: ${f.title}`}><Icon size={18} className={text} aria-label={label} /></span>
                    })}
                    {r.findings.length === 0 && <CircleCheck size={18} className="text-ok" />}
                  </span>
                )}
                <ChevronRight size={18} className="text-muted transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {items.length === 0 && <p className="py-10 text-center text-muted">No pull requests match. Clear the filter to see all of them.</p>}
    </>
  )
}
