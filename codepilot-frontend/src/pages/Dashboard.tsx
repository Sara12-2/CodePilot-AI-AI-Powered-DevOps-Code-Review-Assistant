import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { ArrowRight, CircleAlert, CircleCheck, CircleX, GitPullRequest, LayoutGrid, LoaderCircle, Search, ShieldAlert, TriangleAlert, X } from 'lucide-react'
import { repositories, reviews, user } from '../data/demo'
import { severity } from '../lib/severity'
import type { Review, Severity } from '../data/types'

const tabs = [
  { value: 'all', label: 'All Reviews', icon: LayoutGrid },
  { value: 'attention', label: 'Needs Attention', icon: ShieldAlert },
  { value: 'running', label: 'Reviewing', icon: LoaderCircle },
]
const levels: Severity[] = ['critical', 'warning', 'info']
const card = 'rounded-2xl border border-line bg-white'

const needsAttention = (r: Review) => r.status === 'failed' || r.findings.some((f) => f.severity !== 'info')

function CountUp({ to }: { to: number }) {
  const reduce = useReducedMotion()
  const value = useMotionValue(reduce ? to : 0)
  const rounded = useTransform(value, (v) => Math.round(v))
  useEffect(() => {
    const controls = animate(value, to, { duration: reduce ? 0 : 0.9, ease: 'easeOut' })
    return () => controls.stop()
  }, [to, value, reduce])
  return <motion.span>{rounded}</motion.span>
}

function Status({ review }: { review: Review }) {
  const pill = 'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium'
  if (review.status === 'running') return <span className={`${pill} bg-marker-soft text-warning`}><LoaderCircle size={13} className="motion-safe:animate-spin" />Reviewing</span>
  if (review.status === 'failed') return <span className={`${pill} bg-critical/10 text-critical`}><CircleX size={13} />Failed</span>
  return <span className={`${pill} bg-brand-soft text-brand`}><CircleCheck size={13} />Completed</span>
}

export default function Dashboard() {
  const [params, setParams] = useSearchParams()
  const repo = params.get('repo')
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')

  const findings = reviews.flatMap((r) => r.findings)
  const count = (level: Severity) => findings.filter((f) => f.severity === level).length
  const urgent = reviews.flatMap((r) => r.findings.map((f) => ({ ...f, review: r }))).find((f) => f.severity === 'critical')

  const items = reviews.filter((r) =>
    (!repo || r.repo === repo) &&
    `${r.title} ${r.repo}`.toLowerCase().includes(query.toLowerCase()) &&
    (tab === 'all' || (tab === 'running' ? r.status === 'running' : needsAttention(r))))

  const stats = [
    { label: 'Repositories', value: repositories.length, icon: LayoutGrid, tone: 'bg-brand-soft text-brand' },
    { label: 'Pull requests', value: reviews.length, icon: GitPullRequest, tone: 'bg-brand-soft text-brand' },
    { label: 'Critical findings', value: count('critical'), icon: CircleAlert, tone: 'bg-critical/10 text-critical' },
    { label: 'Warnings', value: count('warning'), icon: TriangleAlert, tone: 'bg-marker-soft text-warning' },
  ]

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-white to-brand-soft p-6">
        <svg aria-hidden viewBox="0 0 400 100" preserveAspectRatio="none" className="absolute inset-y-0 right-0 h-full w-1/2 text-leaf/60">
          <motion.path fill="currentColor" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} d="M0 100C80 90 90 30 180 45S300 10 400 0V100Z" />
        </svg>
        <div className="relative">
          <h1 className="text-3xl font-bold sm:text-4xl">Welcome back, {user.name.split(' ')[0]}</h1>
          <p className="mt-1 text-muted">{findings.length} findings are waiting for you.</p>
        </div>
      </section>

      <ul className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone }, i) => (
          <motion.li key={label} className={`${card} flex items-center gap-3 p-4`}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}><Icon size={22} /></span>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold"><CountUp to={value} /></p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className={`${card} p-5`}>
          <h2 className="text-lg font-bold">Findings by severity</h2>
          <ul className="mt-3 space-y-3">
            {levels.map((level, i) => (
              <li key={level} className="grid grid-cols-[5rem_1fr_1.5rem] items-center gap-3 text-sm">
                <span>{severity[level].label}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-canvas">
                  <motion.span className={`block h-full rounded-full ${severity[level].bg}`} initial={{ width: 0 }}
                    animate={{ width: `${findings.length ? (count(level) / findings.length) * 100 : 0}%` }} transition={{ delay: 0.25 + i * 0.1, duration: 0.6 }} />
                </span>
                <span className="text-right font-medium">{count(level)}</span>
              </li>
            ))}
          </ul>
        </section>

        {urgent && (
          <section className="on-ink flex flex-col rounded-2xl bg-forest p-5 text-white">
            <p className="flex items-center gap-2 text-sm text-leaf"><ShieldAlert size={17} />Fix this first</p>
            <h2 className="mt-2 text-xl font-bold">{urgent.title}</h2>
            <p className="mt-1 text-sm text-white/70">{urgent.review.repo} #{urgent.review.number}, line {urgent.line}</p>
            <Link to={`/reviews/${urgent.review.id}`} className="group mt-auto flex w-fit items-center gap-2 rounded-xl bg-leaf px-4 py-2 text-sm font-semibold text-forest">
              Open review <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </section>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {tabs.map(({ value, label, icon: Icon }) => (
          <button key={value} aria-pressed={tab === value} onClick={() => setTab(value)}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${tab === value ? 'text-white' : 'bg-white'}`}>
            {tab === value && <motion.span layoutId="review-tab" className="absolute inset-0 rounded-xl bg-brand" />}
            <Icon size={16} className="relative" /><span className="relative">{label}</span>
          </button>
        ))}
        <label className="flex w-full items-center gap-2 rounded-xl border border-line bg-white px-3 focus-within:border-brand sm:ml-auto sm:w-64">
          <Search size={16} className="text-muted" />
          <input className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none" placeholder="Filter pull requests" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      {repo && (
        <button onClick={() => setParams({})} className="mt-3 flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-sm text-brand">
          {repo}<X size={14} aria-label="Remove repository filter" />
        </button>
      )}

      <ul className="mt-4 space-y-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((r) => (
            <motion.li key={r.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -24 }} whileHover={{ y: -3 }}>
              <Link to={`/reviews/${r.id}`} className={`${card} group flex flex-wrap items-center gap-4 p-4 transition-shadow hover:shadow-lg hover:shadow-brand/10`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-canvas"><GitPullRequest size={20} /></span>
                <span className="min-w-40 flex-1">
                  <span className="block font-display text-lg font-bold">{r.title}</span>
                  <span className="text-sm text-muted">{r.repo} #{r.number} by {r.author}, {r.updated}</span>
                </span>
                {r.findings.length > 0 && (
                  <span className="flex gap-2">
                    {r.findings.map((f) => {
                      const { icon: Icon, text, label } = severity[f.severity]
                      return <span key={f.id} title={`${label}: ${f.title}`}><Icon size={18} className={text} aria-label={label} /></span>
                    })}
                  </span>
                )}
                <Status review={r} />
                <ArrowRight size={18} className="text-brand transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {items.length === 0 && <p className="py-8 text-center text-muted">No pull requests match. Clear the filter to see all of them.</p>}
    </>
  )
}