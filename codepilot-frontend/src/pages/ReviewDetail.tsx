import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check, ChevronDown, ChevronUp, Copy, FileCode2, LoaderCircle, ThumbsDown, ThumbsUp } from 'lucide-react'
import Code from '../components/Code'
import { reviews } from '../data/demo'
import { severity } from '../lib/severity'
import type { Review } from '../data/types'

export default function ReviewDetail() {
  const { id } = useParams()
  const review = reviews.find((r) => r.id === id)
  if (!review) return <p>This review does not exist. <Link to="/" className="text-brand underline">See all reviews</Link></p>

  return (
    <>
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-brand"><ArrowLeft size={16} /> All reviews</Link>
      <h1 className="mt-2 text-3xl font-bold">{review.title}</h1>
      <p className="mb-6 text-muted">{review.repo} #{review.number} by {review.author}, {review.updated}</p>
      {review.findings.length ? <Workspace key={review.id} review={review} /> : (
        <div className="flex flex-col items-center gap-3 rounded-xl bg-white p-12 text-center">
          {review.status === 'running' && <LoaderCircle size={28} className="text-brand motion-safe:animate-spin" />}
          <p className="max-w-sm">{review.status === 'running' ? 'Checking the changed files. Findings appear here when the review finishes.' : 'The review stopped before it finished. Push a new commit to run it again.'}</p>
        </div>
      )}
    </>
  )
}

function Workspace({ review }: { review: Review }) {
  const [index, setIndex] = useState(0)
  const [votes, setVotes] = useState<Record<string, 'up' | 'down'>>({})
  const [copied, setCopied] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const total = review.findings.length
  const finding = review.findings[index]
  const { icon: Icon, label, text } = severity[finding.severity]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLInputElement) return
      if (e.key === 'j') setIndex((i) => Math.min(i + 1, total - 1))
      if (e.key === 'k') setIndex((i) => Math.max(i - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [total])

  useEffect(() => {
    const row = box.current?.querySelector<HTMLElement>(`[data-line="${finding.line}"]`)
    if (row && box.current) box.current.scrollTo({ top: row.offsetTop - box.current.clientHeight / 2, behavior: 'smooth' })
  }, [finding.line])

  const copy = () => navigator.clipboard?.writeText(finding.fix).then(() => setCopied(finding.id), () => setCopied(''))
  const vote = (v: 'up' | 'down') =>
    `flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm ${votes[finding.id] === v ? 'border-brand bg-brand-soft text-brand' : 'border-line'}`

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="on-ink overflow-hidden rounded-xl bg-forest text-white">
        <p className="flex items-center gap-2 border-b border-white/10 px-4 py-3 font-mono text-sm text-white/70"><FileCode2 size={15} />{review.file}</p>
        <div ref={box} className="relative max-h-[32rem] overflow-auto py-3 font-mono text-[13px] leading-7">
          {review.code.split('\n').map((line, i) => {
            const n = i + 1
            const found = review.findings.findIndex((f) => f.line === n)
            return (
              <div key={n} data-line={n} className="relative flex w-max min-w-full">
                {finding.line === n && <motion.span layoutId="highlight" className="absolute inset-0 border-l-4 border-marker bg-marker/20" transition={{ type: 'spring', stiffness: 380, damping: 36 }} />}
                <span className="relative flex w-14 shrink-0 items-center justify-end gap-2 pr-4 text-white/40">
                  {found >= 0 && <button onClick={() => setIndex(found)} aria-label={`Show finding on line ${n}`} className={`size-2.5 rounded-full ${severity[review.findings[found].severity].bg} ring-2 ring-white/40`} />}
                  {n}
                </span>
                <code className="relative whitespace-pre pr-6"><Code text={line} /></code>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl bg-white p-5 lg:sticky lg:top-20">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">Finding {index + 1} of {total}</p>
          <div className="flex gap-1">
            <button aria-label="Previous finding" title="Previous (K)" disabled={index === 0} onClick={() => setIndex(index - 1)} className="rounded-lg border border-line p-1.5 disabled:opacity-30"><ChevronUp size={16} /></button>
            <button aria-label="Next finding" title="Next (J)" disabled={index === total - 1} onClick={() => setIndex(index + 1)} className="rounded-lg border border-line p-1.5 disabled:opacity-30"><ChevronDown size={16} /></button>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={finding.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.16 }}>
            <p className={`mt-4 flex items-center gap-2 text-sm font-semibold ${text}`}><Icon size={17} />{label}, line {finding.line}, found by {finding.source}</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight">{finding.title}</h2>
            <p className="mt-3">{finding.explanation}</p>
            <h3 className="mt-5 font-semibold">Suggested fix</h3>
            <p className="text-muted">{finding.suggestion}</p>
            <div className="mt-2 flex items-start gap-2 rounded-lg bg-marker-soft p-3">
              <code className="min-w-0 flex-1 break-words font-mono text-[13px]">{finding.fix}</code>
              <button onClick={copy} aria-label="Copy fix">{copied === finding.id ? <Check size={17} className="text-ok" /> : <Copy size={17} />}</button>
            </div>
            <div className="mt-5 flex gap-2">
              <button className={vote('up')} aria-pressed={votes[finding.id] === 'up'} onClick={() => setVotes({ ...votes, [finding.id]: 'up' })}><ThumbsUp size={15} />Useful</button>
              <button className={vote('down')} aria-pressed={votes[finding.id] === 'down'} onClick={() => setVotes({ ...votes, [finding.id]: 'down' })}><ThumbsDown size={15} />Not correct</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
