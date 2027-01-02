import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, FolderGit2, House, LogOut, MessageSquare, Rocket, Search, Settings } from 'lucide-react'
import CommandMenu from './CommandMenu'
import Logo from './Logo'
import { user } from '../data/demo'

const links = [
  { to: '/', label: 'Dashboard', icon: House },
  { to: '/repositories', label: 'Repositories', icon: FolderGit2 },
  { to: '/ask', label: 'Ask the Code', icon: MessageSquare },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/signin', label: 'Logout', icon: LogOut },
]

export default function Layout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const [search, setSearch] = useState(false)
  const [profile, setProfile] = useState(false)

  useEffect(() => setProfile(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch((s) => !s) }
      if (e.key === 'Escape') setProfile(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="flex min-w-0 flex-col border-b border-line bg-white p-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <Link to="/"><Logo /></Link>
        <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col lg:overflow-visible">
          {links.map(({ to, label, icon: Icon }) => {
            const current = to === '/' ? pathname === '/' || pathname.startsWith('/reviews') : pathname === to
            return (
              <NavLink key={to} to={to} className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 font-medium ${current ? 'text-brand' : 'text-ink hover:bg-canvas'}`}>
                {current && <motion.span layoutId="nav" className="absolute inset-0 rounded-xl bg-brand-soft" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <Icon size={20} className="relative" />
                <span className="relative">{label}</span>
              </NavLink>
            )
          })}
        </nav>
        <div className="relative mt-auto hidden shrink-0 overflow-hidden rounded-2xl bg-brand-soft p-5 text-center lg:block">
          <svg aria-hidden viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-leaf">
            <path fill="currentColor" d="M0 35C50 5 90 55 140 35S190 15 200 20V60H0Z" />
          </svg>
          <motion.span className="relative mx-auto grid w-fit text-brand" animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
            <Rocket size={52} strokeWidth={1.5} />
          </motion.span>
          <p className="relative mt-4 font-display font-bold leading-snug">Build Better Code<br />with CodePilot AI</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center gap-4 border-b border-line bg-white px-4 py-3 md:px-8">
          <button onClick={() => setSearch(true)} className="flex w-full max-w-sm items-center gap-3 rounded-full bg-canvas px-4 py-2 text-left text-muted">
            <Search size={18} /><span className="flex-1 truncate">Search repositories...</span>
            <kbd className="hidden font-mono text-xs sm:inline">Ctrl K</kbd>
          </button>
          <div className="relative ml-auto">
            <button onClick={() => setProfile(!profile)} aria-expanded={profile} className="flex items-center gap-2 font-medium">
              <span className="grid size-9 place-items-center rounded-full bg-forest text-sm text-white">{user.initials}</span>
              <span className="hidden sm:inline">{user.name}</span>
              <ChevronDown size={16} className={`transition-transform ${profile ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {profile && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                  className="absolute right-0 z-30 mt-2 w-40 rounded-xl border border-line bg-white p-1 shadow-xl">
                  <Link to="/settings" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-canvas"><Settings size={16} />Settings</Link>
                  <Link to="/signin" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-canvas"><LogOut size={16} />Logout</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          <motion.main key={pathname} className="mx-auto max-w-6xl px-4 py-6 md:px-8"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {outlet}
          </motion.main>
        </AnimatePresence>
        <p className="pb-6 text-center text-sm text-muted">Demo with sample data</p>
      </div>
      <CommandMenu open={search} onClose={() => setSearch(false)} />
    </div>
  )
}
