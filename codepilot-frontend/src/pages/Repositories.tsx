import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { CircleCheck, DatabaseZap, FolderGit2, Plus } from 'lucide-react'
import { repositories } from '../data/demo'

export default function Repositories() {
  const [done, setDone] = useState<Record<string, number>>(Object.fromEntries(repositories.map((r) => [r.id, r.indexed ? r.files : 0])))
  const [busy, setBusy] = useState('')
  const [notice, setNotice] = useState(false)

  // Simulated indexing progress. Replace with job status from your API.
  useEffect(() => {
    const repo = repositories.find((r) => r.id === busy)
    if (!repo) return
    const timer = setInterval(() => setDone((d) => ({ ...d, [repo.id]: Math.min(d[repo.id] + 1, repo.files) })), 60)
    return () => clearInterval(timer)
  }, [busy])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Repositories</h1>
          <p className="mt-1 text-muted">Index a repository to ask questions about its code.</p>
        </div>
        <button onClick={() => setNotice(true)} className="flex items-center gap-2 rounded-lg bg-cobalt px-4 py-2 font-medium text-white"><Plus size={17} />Connect repository</button>
      </div>
      {notice && <p role="status" className="mt-4 rounded-lg bg-cobalt-soft p-3 text-cobalt">GitHub is not connected in this demo. Your GitHub App install link goes here.</p>}
      <ul className="mt-8 border-t-2 border-ink">
        {repositories.map((repo) => {
          const count = done[repo.id]
          const ready = count === repo.files
          return (
            <li key={repo.id} className="grid items-center gap-4 border-b border-line px-2 py-6 md:grid-cols-[1fr_1fr_10rem]">
              <div className="flex items-center gap-4">
                <FolderGit2 size={24} className="text-cobalt" />
                <div>
                  <p className="font-display text-xl font-semibold">{repo.name}</p>
                  <p className="text-sm text-muted">{repo.language}, {repo.openPulls} open pull requests</p>
                </div>
              </div>
              <div>
                <div className="h-2 overflow-hidden rounded-full bg-line">
                  <motion.div className={`h-full ${ready ? 'bg-ok' : 'bg-cobalt'}`} initial={{ width: 0 }} animate={{ width: `${(count / repo.files) * 100}%` }} />
                </div>
                <p className="mt-1 text-sm text-muted">{count} of {repo.files} files indexed</p>
              </div>
              {ready ? <p className="flex items-center gap-2 text-ok md:justify-self-end"><CircleCheck size={18} />Ready</p> : (
                <button disabled={busy === repo.id} onClick={() => setBusy(repo.id)} className="flex items-center gap-2 rounded-lg border border-ink px-3 py-1.5 disabled:opacity-50 md:justify-self-end">
                  <DatabaseZap size={16} />{busy === repo.id ? 'Indexing' : 'Index code'}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
