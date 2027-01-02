import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, CircleAlert, RotateCcw } from 'lucide-react'
import Code from '../components/Code'
import Logo from '../components/Logo'
import { loginCode } from '../data/demo'

const lines = loginCode.split('\n').slice(7, 14)

// The product shown working: a scan passes over the code, then a comment lands on the risky line.
function LiveReview() {
  const [run, setRun] = useState(0)
  return (
    <div>
      <div key={run} className="relative overflow-hidden rounded-xl bg-forest py-4 font-mono text-xs leading-7 text-white shadow-2xl sm:text-[13px]">
        <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 h-14 bg-gradient-to-b from-transparent via-marker/25 to-transparent"
          initial={{ top: '-20%', opacity: 1 }} animate={{ top: '100%', opacity: 0 }} transition={{ duration: 1.6, ease: 'linear', delay: 0.3, opacity: { delay: 1.8, duration: 0.2 } }} />
        {lines.map((line, i) => (
          <div key={i}>
            <div className="relative flex overflow-hidden px-4">
              {i === 2 && <motion.span className="absolute inset-0 origin-left border-l-4 border-marker bg-marker/15" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.9, duration: 0.35 }} />}
              <span className="relative w-8 shrink-0 text-white/35">{i + 8}</span>
              <code className="relative whitespace-pre"><Code text={line} /></code>
            </div>
            {i === 2 && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ delay: 2.3, duration: 0.35 }} className="overflow-hidden">
                <div className="mx-4 my-2 flex gap-2 rounded-lg bg-white p-3 font-sans text-sm leading-6 text-ink">
                  <CircleAlert size={18} className="mt-0.5 shrink-0 text-critical" />
                  <p><strong>User input reaches the database query.</strong> Check that the email is a string first.</p>
                </div>
              </motion.div>
            )}
          </div>
        ))}
      </div>
      <button onClick={() => setRun((r) => r + 1)} className="mt-3 flex items-center gap-2 text-sm text-white/70 hover:text-white"><RotateCcw size={14} /> Replay</button>
    </div>
  )
}

export default function SignIn() {
  const navigate = useNavigate()
  return (
    <div className="on-ink min-h-screen bg-[#152619] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6">
        <Logo />
        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-[5fr_6fr]">
          <div>
            <h1 className="text-5xl font-bold leading-[1.02] sm:text-6xl">A second pair of eyes on every pull request</h1>
            <p className="mt-6 max-w-md text-lg text-white/70">CodePilot scans your changes, explains what could go wrong and shows you how to fix it.</p>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/')}
              className="mt-8 flex items-center gap-2 rounded-lg bg-leaf px-6 py-3 font-semibold text-forest">
              Open the demo <ArrowRight size={18} />
            </motion.button>
            <p className="mt-3 text-sm text-white/50">Sample data. No account needed.</p>
          </div>
          <div className="min-w-0"><LiveReview /></div>
        </div>
      </div>
    </div>
  )
}
