import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ChevronRight,
  CircleCheck,
  CircleX,
  LoaderCircle,
  Search,
  Inbox as InboxIcon,
} from 'lucide-react'
import { reviews } from '../data/demo'
import { severity } from '../lib/severity'
import type { Severity } from '../data/types'

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'attention', label: 'Needs attention' },
  { value: 'running', label: 'Reviewing' },
]

const levels: Severity[] = ['critical', 'high', 'medium', 'low', 'info']

export default function Inbox() {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')

  const all = reviews.flatMap((r) => r.findings ?? [])

  const items = reviews.filter((r) => {
    const matchesQuery = `${r.title} ${r.repo}`
      .toLowerCase()
      .includes(query.toLowerCase())
    if (!matchesQuery) return false
    if (tab === 'all') return true
    if (tab === 'running') return r.status === 'running'
    const findings = r.findings ?? []
    return (
      r.status === 'failed' ||
      findings.some((f) => f.severity !== 'info')
    )
  })

  const counts = levels.map(
    (l) => all.filter((f) => f.severity === l).length
  )
  const total = counts.reduce((a, b) => a + b, 0)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-ink">
            {total === 0
              ? 'No findings yet'
              : `${total} finding${total === 1 ? '' : 's'} waiting for you`}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review the latest pull requests from your connected repositories.
          </p>
        </div>
      </div>

      {/* Severity bar */}
      {total > 0 && (
        <>
          <div className="mt-5 flex h-3 max-w-2xl gap-1" aria-hidden>
            {levels.map((l, i) => {
              const count = counts[i]
              if (count === 0) return null
              return (
                <motion.span
                  key={l}
                  className={`rounded-full ${severity[l].bg}`}
                  style={{
                    flexGrow: count,
                    flexBasis: 0,
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 0.15 + i * 0.12,
                    duration: 0.5,
                    ease: 'easeOut',
                  }}
                />
              )
            })}
          </div>

          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {levels.map((l, i) => {
              const count = counts[i]
              return (
                <li
                  key={l}
                  className={`flex items-center gap-2 ${
                    count === 0 ? 'opacity-40' : ''
                  }`}
                >
                  <span
                    className={`size-2 rounded-full ${severity[l].bg}`}
                  />
                  {count} {severity[l].label.toLowerCase()}
                </li>
              )
            })}
          </ul>
        </>
      )}

      {/* Tabs + search */}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg border border-line bg-surface p-1">
          {tabs.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={tab === t.value}
              onClick={() => setTab(t.value)}
              className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                tab === t.value
                  ? 'text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {tab === t.value && (
                <motion.span
                  layoutId="tab"
                  className="absolute inset-0 rounded-md bg-cobalt"
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <label className="ml-auto flex items-center gap-2 border-b-2 border-line focus-within:border-cobalt">
          <Search size={16} className="text-muted" />
          <input
            className="bg-transparent py-1.5 text-sm text-ink outline-none placeholder:text-faint"
            placeholder="Filter pull requests"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {/* List */}
      {items.length > 0 ? (
        <ul className="mt-4 border-t-2 border-ink">
          <AnimatePresence initial={false} mode="popLayout">
            {items.map((r) => (
              <motion.li
                key={r.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -24 }}
                className="border-b border-line"
              >
                <Link
                  to={`/reviews/${r.id}`}
                  className="group flex flex-wrap items-center gap-x-6 gap-y-2 px-2 py-5 transition-colors hover:bg-surface"
                >
                  <span className="w-12 font-mono text-sm text-muted">
                    #{r.number}
                  </span>

                  <span className="min-w-52 flex-1">
                    <span className="block font-display text-xl font-semibold text-ink group-hover:text-cobalt">
                      {r.title}
                    </span>
                    <span className="text-sm text-muted">
                      {r.repo}, by {r.author}, {r.updated}
                    </span>
                  </span>

                  {r.status === 'running' && (
                    <span className="flex items-center gap-2 text-sm text-cobalt">
                      <LoaderCircle
                        size={16}
                        className="motion-safe:animate-spin"
                      />
                      Reviewing
                    </span>
                  )}

                  {r.status === 'failed' && (
                    <span className="flex items-center gap-2 text-sm text-critical">
                      <CircleX size={16} />
                      Review failed
                    </span>
                  )}

                  {r.status === 'completed' && (
                    <span className="flex items-center gap-3">
                      {(r.findings ?? []).map((f) => {
                        const {
                          icon: Icon,
                          text,
                          label,
                        } = severity[f.severity]
                        const title =
                          'title' in f
                            ? (f as { title?: string }).title
                            : 'message' in f
                            ? (f as { message?: string }).message
                            : label
                        return (
                          <span
                            key={f.id}
                            title={`${label}: ${title ?? ''}`}
                          >
                            <Icon
                              size={18}
                              className={text}
                              aria-label={label}
                            />
                          </span>
                        )
                      })}
                      {(r.findings ?? []).length === 0 && (
                        <CircleCheck size={18} className="text-ok" />
                      )}
                    </span>
                  )}

                  <ChevronRight
                    size={18}
                    className="text-muted transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed border-line bg-surface py-12 text-center">
          <span className="grid size-10 place-items-center rounded-lg bg-surface-2 text-muted">
            <InboxIcon size={20} />
          </span>
          <p className="text-sm font-medium text-ink">
            {query ? 'No matches' : 'No pull requests yet'}
          </p>
          <p className="max-w-sm text-sm text-muted">
            {query
              ? 'Try a different search term or clear the filter.'
              : 'Open a pull request on a connected repository to see it here.'}
          </p>
        </div>
      )}
    </div>
  )
}