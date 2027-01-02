import { useState } from 'react'
import { FileCode2, Lightbulb, ThumbsDown, ThumbsUp } from 'lucide-react'
import type { Finding } from '../data/types'
import { Panel, SeverityBadge } from './ui'

export default function FindingCard({ finding }: { finding: Finding }) {
  const [vote, setVote] = useState<'useful' | 'wrong' | null>(null)
  const button = (value: 'useful' | 'wrong') =>
    `flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm ${vote === value ? 'border-brand bg-brand-soft text-brand-dark' : 'border-line hover:bg-canvas'}`

  return (
    <Panel className="overflow-hidden">
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <SeverityBadge level={finding.severity} />
          <span className="text-sm text-muted">Found by {finding.source}</span>
        </div>
        <h3 className="mt-2 font-semibold">{finding.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <FileCode2 size={15} /> {finding.file}, line {finding.line}
        </p>
      </div>
      <div className="overflow-x-auto border-y border-line bg-[#fafbfc] py-2 font-mono text-[13px] leading-6">
        {finding.diff.map((d) => (
          <div key={d.line} className={`flex w-max min-w-full border-l-4 ${d.line === finding.line ? 'border-brand bg-brand-soft' : 'border-transparent'}`}>
            <span className="w-12 shrink-0 select-none pr-3 text-right text-muted">{d.line}</span>
            <span className="w-4 shrink-0 select-none text-brand">{d.kind === 'added' ? '+' : d.kind === 'removed' ? '-' : ''}</span>
            <code className="whitespace-pre pr-4">{d.code}</code>
          </div>
        ))}
      </div>
      <div className="space-y-3 p-4">
        <p className="max-w-prose">{finding.explanation}</p>
        <p className="flex max-w-prose gap-2 rounded-md bg-brand-soft p-3 text-brand-dark">
          <Lightbulb size={18} className="mt-0.5 shrink-0" />
          {finding.suggestion}
        </p>
        <div className="flex gap-2">
          <button className={button('useful')} aria-pressed={vote === 'useful'} onClick={() => setVote('useful')}><ThumbsUp size={15} /> Useful</button>
          <button className={button('wrong')} aria-pressed={vote === 'wrong'} onClick={() => setVote('wrong')}><ThumbsDown size={15} /> Not correct</button>
        </div>
      </div>
    </Panel>
  )
}
