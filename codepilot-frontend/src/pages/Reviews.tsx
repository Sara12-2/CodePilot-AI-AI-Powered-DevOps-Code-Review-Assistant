import { useState } from 'react'
import { Search } from 'lucide-react'
import ReviewList from '../components/ReviewList'
import { PageHeader } from '../components/ui'
import { reviews } from '../data/demo'

export default function Reviews() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')

  const items = reviews.filter(
    (r) =>
      (status === 'all' || r.status === status) &&
      `${r.title} ${r.repo}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader
        title="Reviews"
        text="Every pull request CodePilot has looked at."
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <label className="flex flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 focus-within:border-cobalt">
          <Search size={16} className="text-muted" />
          <input
            className="w-full bg-transparent py-2 text-sm text-ink outline-none placeholder:text-faint"
            placeholder="Search by title or repository"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <select
          aria-label="Filter by status"
          className="rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="completed">Completed</option>
          <option value="running">Reviewing</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <ReviewList items={items} />
    </div>
  )
}