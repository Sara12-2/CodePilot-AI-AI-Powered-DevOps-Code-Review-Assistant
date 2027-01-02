import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Clock, EllipsisVertical, FolderGit2, GitBranch, GitPullRequest, History, LayoutGrid, ScanSearch, Star, UserRound } from 'lucide-react'
import { repositories } from '../data/demo'
import type { Repository } from '../data/types'

const tabs = [
  { value: 'all', label: 'All Repositories', icon: LayoutGrid },
  { value: 'mine', label: 'My Repos', icon: UserRound },
  { value: 'favorites', label: 'Favorites', icon: Star },
  { value: 'recent', label: 'Recent', icon: Clock },
]

const activity = [
  { id: 'r1', icon: ScanSearch, text: 'Code review completed on', repo: 'CodePilot AI', detail: 'by CodePilot AI Bot', when: '2 days ago' },
  { id: 'r2', icon: GitPullRequest, text: 'New pull request on', repo: 'CampusConnect', detail: '#17: Show order history page', when: '1 week ago' },
]

function RepoCard({ repo, onChange }: { repo: Repository; onChange: (next: Partial<Repository>) => void }) {
  const [menu, setMenu] = useState(false)
  const [progress, setProgress] = useState<number | null>(null)

  // Simulated indexing progress. Replace with job status from your API.
  useEffect(() => {
    if (progress === null) return
    if (progress >= 100) { onChange({ indexed: true }); setProgress(null); return }
    const t = setTimeout(() => setProgress(progress + 4), 80)
    return () => clearTimeout(t)
  }, [progress, onChange])

  const item = 'block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-canvas disabled:text-muted'

  return (
    <motion.li layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} whileHover={{ y: -3 }}
      className="relative min-w-0 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-lg hover:shadow-brand/10">
      <div className="flex gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-canvas"><FolderGit2 size={22} /></span>
        <div className="min-w-0 flex-1">
          <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold">{repo.name}
            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-sans text-xs font-medium text-brand">Public</span>
          </h2>
          <p className="truncate text-sm text-muted">{repo.description}</p>
        </div>
        <button aria-label={`Options for ${repo.name}`} aria-expanded={menu} onClick={() => setMenu(!menu)} className="h-fit rounded-lg p-1 hover:bg-canvas"><EllipsisVertical size={18} /></button>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} onMouseLeave={() => setMenu(false)}
            className="absolute right-3 top-12 z-20 w-52 rounded-xl border border-line bg-white p-1 shadow-xl">
            <button className={item} onClick={() => onChange({ favorite: !repo.favorite })}>{repo.favorite ? 'Remove from favorites' : 'Add to favorites'}</button>
            <button className={item} disabled={repo.indexed || progress !== null} onClick={() => setProgress(0)}>{repo.indexed ? 'Code is indexed' : 'Index code'}</button>
            {repo.indexed && <Link className={item} to={`/ask?repo=${encodeURIComponent(repo.name)}`}>Ask about this code</Link>}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-4 flex items-center gap-3 text-sm text-muted">
        <span className="flex items-center gap-1" title="Stars"><Star size={15} className={repo.favorite ? 'fill-marker text-marker' : ''} />{repo.stars}</span>
        <span className="flex items-center gap-1" title="Branches"><GitBranch size={15} />{repo.branches}</span>
        <span className="truncate">{progress === null ? `Updated ${repo.updated}` : `Indexing ${progress}%`}</span>
        <Link to={`/?repo=${encodeURIComponent(repo.name)}`} className="group ml-auto flex items-center gap-1 rounded-full bg-brand-soft px-4 py-1.5 font-medium text-brand">
          View <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      {progress !== null && <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-brand transition-all" style={{ width: `${progress}%` }} /></div>}
    </motion.li>
  )
}

export default function Repositories() {
  const [repos, setRepos] = useState(repositories)
  const [tab, setTab] = useState('all')
  const [notice, setNotice] = useState(false)
  // "repositories" is already ordered from newest to oldest.
  const shown = repos.filter((r) => (tab === 'mine' ? r.mine : tab === 'favorites' ? r.favorite : true)).slice(0, tab === 'recent' ? 2 : undefined)
  const [update] = useState(() => {
    const cache = new Map<string, (next: Partial<Repository>) => void>()
    return (id: string) => {
      if (!cache.has(id)) cache.set(id, (next) => setRepos((all) => all.map((r) => (r.id === id ? { ...r, ...next } : r))))
      return cache.get(id)!
    }
  })

  return (
    <>
      <section className="relative flex flex-wrap items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-white to-brand-soft p-5">
        <svg aria-hidden viewBox="0 0 400 100" preserveAspectRatio="none" className="absolute inset-y-0 right-0 h-full w-1/2 text-leaf/60">
          <path fill="currentColor" d="M0 100C80 90 90 30 180 45S300 10 400 0V100Z" />
        </svg>
        <span className="relative grid size-20 place-items-center rounded-2xl bg-leaf text-forest"><FolderGit2 size={40} /></span>
        <div className="relative min-w-52 flex-1">
          <h1 className="text-4xl font-bold">Repositories</h1>
          <p className="text-muted">Manage your GitHub repositories and start code reviews.</p>
        </div>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => setNotice(true)}
          className="relative flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white">
          <GitBranch size={18} />Connect GitHub
        </motion.button>
      </section>
      {notice && <p role="status" className="mt-3 rounded-xl bg-brand-soft p-3 text-brand">GitHub is not connected in this demo. Your GitHub App install link goes here.</p>}

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map(({ value, label, icon: Icon }) => (
          <button key={value} aria-pressed={tab === value} onClick={() => setTab(value)}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${tab === value ? 'text-white' : 'bg-white'}`}>
            {tab === value && <motion.span layoutId="repo-tab" className="absolute inset-0 rounded-xl bg-brand" />}
            <Icon size={16} className="relative" /><span className="relative">{label}</span>
          </button>
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((repo) => <RepoCard key={repo.id} repo={repo} onChange={update(repo.id)} />)}
        </AnimatePresence>
      </ul>
      {shown.length === 0 && <p className="py-8 text-center text-muted">No favorites yet. Add one from a repository menu.</p>}

      <section className="mt-5 rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold"><History size={22} />Recent Activity</h2>
          <Link to="/" className="flex items-center gap-1 font-medium text-brand">View All <ArrowRight size={16} /></Link>
        </div>
        <ul className="mt-2 divide-y divide-line">
          {activity.map(({ id, icon: Icon, text, repo, detail, when }) => (
            <li key={id}>
              <Link to={`/reviews/${id}`} className="flex items-center gap-4 py-3 hover:bg-canvas">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-white"><Icon size={17} /></span>
                <span className="min-w-0 flex-1"><span className="block">{text} <strong>{repo}</strong></span><span className="text-sm text-muted">{detail}</span></span>
                <span className="flex items-center gap-2 text-sm text-muted">{when}<span className="size-2 rounded-full bg-brand" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
