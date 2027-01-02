import { Link } from 'react-router-dom'
import { ChevronRight, GitPullRequest } from 'lucide-react'
import type { Review } from '../data/types'
import { Panel, StatusLabel } from './ui'

export default function ReviewList({ items }: { items: Review[] }) {
  if (items.length === 0)
    return <Panel className="p-8 text-center text-muted">No reviews match. Clear the search or choose another status.</Panel>

  return (
    <Panel className="divide-y divide-line">
      {items.map((r) => (
        <Link key={r.id} to={`/reviews/${r.id}`} className="flex items-center gap-4 p-4 hover:bg-brand-soft/50">
          <GitPullRequest size={20} className="shrink-0 text-brand" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{r.title}</p>
            <p className="text-sm text-muted">{r.repo} #{r.number} by {r.author}, {r.updated}</p>
          </div>
          <div className="text-right">
            <StatusLabel value={r.status} />
            {r.status === 'completed' && <p className="text-sm text-muted">{r.findings.length} {r.findings.length === 1 ? 'finding' : 'findings'}</p>}
          </div>
          <ChevronRight size={18} className="hidden shrink-0 text-muted sm:block" />
        </Link>
      ))}
    </Panel>
  )
}
