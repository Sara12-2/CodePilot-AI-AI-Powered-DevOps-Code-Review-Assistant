import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Bot, FileCode2, SendHorizontal } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { repositories } from '../data/demo'

interface Message { question: string; answer: string; source?: string }

const examples = ['Where is login handled?', 'How are passwords checked?']

// Placeholder answer. Replace with a call to your RAG endpoint.
function reply(question: string, repo: string): Message {
  if (repo === 'CodePilot AI' && /login|password|auth/i.test(question))
    return { question, answer: 'Login is handled by the POST /login route. It finds the user by email, then compares the password with the stored hash using bcrypt.', source: 'src/routes/login.ts, lines 8-14' }
  return { question, answer: 'This demo only has a sample answer about login in CodePilot AI. Connect the backend to answer other questions.' }
}

// Reveals an answer word by word, as a streamed response would.
function Streamed({ text, onTick }: { text: string; onTick: () => void }) {
  const words = text.split(' ')
  const [count, setCount] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? words.length : 0))
  useEffect(() => {
    if (count >= words.length) return
    const t = setTimeout(() => { setCount(count + 1); onTick() }, 45)
    return () => clearTimeout(t)
  }, [count, words.length, onTick])
  return <p>{words.slice(0, count).join(' ')}</p>
}

export default function Ask() {
  const indexed = repositories.filter((r) => r.indexed)
  const requested = useSearchParams()[0].get('repo')
  const [repo, setRepo] = useState(indexed.find((r) => r.name === requested)?.name ?? indexed[0].name)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const end = useRef<HTMLDivElement>(null)
  const scroll = useRef(() => end.current?.scrollIntoView({ block: 'nearest' })).current

  const ask = (q: string) => { if (q.trim()) { setMessages((m) => [...m, reply(q, repo)]); setInput('') } }
  const submit = (e: FormEvent) => { e.preventDefault(); ask(input) }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-4xl font-bold">Ask the code</h1>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Repository">
        {indexed.map((r) => (
          <button key={r.id} aria-pressed={repo === r.name} onClick={() => { setRepo(r.name); setMessages([]) }}
            className={`rounded-full border px-4 py-1 text-sm ${repo === r.name ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>{r.name}</button>
        ))}
      </div>
      <div className="min-h-72 space-y-8 py-8" aria-live="polite">
        {messages.length === 0 && (
          <div className="space-y-2">
            {examples.map((q, i) => (
              <motion.button key={q} onClick={() => ask(q)} whileHover={{ x: 6 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                className="block font-display text-2xl text-muted hover:text-brand">{q}</motion.button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-semibold">{m.question}</h2>
            <div className="mt-3 flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-white"><Bot size={17} /></span>
              <div>
                <Streamed text={m.answer} onTick={scroll} />
                {m.source && <Link to="/reviews/r1" className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 font-mono text-xs text-brand"><FileCode2 size={14} />{m.source}</Link>}
              </div>
            </div>
          </motion.div>
        ))}
        <div ref={end} />
      </div>
      <form onSubmit={submit} className="sticky bottom-4 flex gap-2 rounded-xl bg-white p-2 shadow-xl shadow-ink/10">
        <input aria-label="Your question" placeholder={`Ask about ${repo}`} value={input} onChange={(e) => setInput(e.target.value)} className="min-w-0 flex-1 px-3 outline-none focus-visible:outline-2" />
        <button className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-medium text-white"><SendHorizontal size={16} />Ask</button>
      </form>
    </div>
  )
}
