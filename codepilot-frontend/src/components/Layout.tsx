import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { FolderGit2, Inbox, LogOut, MessagesSquare, Search, Settings } from 'lucide-react'
import CommandMenu from './CommandMenu'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Reviews', icon: Inbox },
  { to: '/repositories', label: 'Repositories', icon: FolderGit2 },
  { to: '/ask', label: 'Ask the code', icon: MessagesSquare },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Layout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setMenu((m) => !m) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="on-ink sticky top-0 z-40 bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-4 md:px-8">
          <Link to="/" className="py-3"><Logo /></Link>
          <nav className="order-last flex w-full overflow-x-auto md:order-none md:w-auto">
            {links.map(({ to, label, icon: Icon }) => {
              const current = to === '/' ? pathname === '/' || pathname.startsWith('/reviews') : pathname === to
              return (
                <NavLink key={to} to={to} className={`relative flex shrink-0 items-center gap-2 px-3 py-4 text-sm ${current ? 'text-white' : 'text-white/65 hover:text-white'}`}>
                  <Icon size={16} />{label}
                  {current && <motion.span layoutId="nav" className="absolute inset-x-2 bottom-0 h-[3px] rounded-t bg-marker" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                </NavLink>
              )
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3 py-3">
            <button onClick={() => setMenu(true)} aria-label="Search" className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white/80 hover:bg-white/15">
              <Search size={15} /><span className="hidden sm:inline">Search</span>
              <kbd className="hidden font-mono text-xs text-white/50 sm:inline">Ctrl K</kbd>
            </button>
            <Link to="/signin" aria-label="Sign out" className="text-white/65 hover:text-white"><LogOut size={18} /></Link>
          </div>
        </div>
      </header>
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={pathname} className="mx-auto max-w-7xl px-4 py-8 md:px-8"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {outlet}
        </motion.main>
      </AnimatePresence>
      <p className="pb-6 text-center text-sm text-muted">Demo with sample data</p>
      <CommandMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}
