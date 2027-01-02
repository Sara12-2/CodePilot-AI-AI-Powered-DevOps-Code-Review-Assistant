// Sample data for the demo. Replace these exports with API calls when the backend is ready.
import type { Repository, Review } from './types'

export const user = { name: 'Sara Manzoor', initials: 'SM' }

export const repositories: Repository[] = [
  { id: '1', name: 'CodePilot AI', description: 'AI-Powered DevOps and Code Review Assistant', language: 'TypeScript', stars: 12, branches: 3, updated: '2 days ago', files: 84, openPulls: 2, indexed: true, mine: true, favorite: true },
  { id: '2', name: 'CampusConnect', description: 'Smart University Management Platform', language: 'TypeScript', stars: 28, branches: 7, updated: '1 week ago', files: 126, openPulls: 1, indexed: true, mine: true, favorite: false },
  { id: '3', name: 'PaperMind-AI', description: 'AI PDF Assistant with Citations', language: 'TypeScript', stars: 15, branches: 5, updated: '2 weeks ago', files: 58, openPulls: 1, indexed: true, mine: true, favorite: false },
  { id: '4', name: 'StudySmart AI', description: 'Smart Study Companion', language: 'TypeScript', stars: 10, branches: 2, updated: '3 weeks ago', files: 37, openPulls: 0, indexed: false, mine: true, favorite: false },
]

export const loginCode = `import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../models/user'

const router = Router()

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid login' })
  res.json({ id: user.id })
})

export default router`

const ordersCode = `import { useEffect, useState } from 'react'
import { loadOrders, type Order } from '../api/orders'

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])

  // Fetch the order history
  useEffect(() => {
    loadOrders().then(setOrders)
  })

  return <OrderTable orders={orders} />
}`

export const reviews: Review[] = [
  {
    id: 'r1', repo: 'CodePilot AI', number: 42, title: 'Add user login endpoint', author: 'ali-dev',
    status: 'completed', updated: '10 minutes ago', file: 'src/routes/login.ts', code: loginCode,
    findings: [
      {
        id: 'f1', severity: 'critical', source: 'Semgrep', line: 10, title: 'User input reaches the database query',
        explanation: 'The email from the request goes straight into the query. An attacker can send a query object instead of text and match accounts they should not.',
        suggestion: 'Reject anything that is not a string before running the query.',
        fix: "if (typeof email !== 'string') return res.sendStatus(400)",
      },
      {
        id: 'f2', severity: 'warning', source: 'AI review', line: 11, title: 'A missing user crashes the request',
        explanation: 'When no account matches, user is null and reading passwordHash throws, so the server returns an error.',
        suggestion: 'Return the same 401 response you use for a wrong password.',
        fix: "if (!user) return res.status(401).json({ error: 'Invalid login' })",
      },
      {
        id: 'f3', severity: 'info', source: 'ESLint', line: 3, title: 'jwt is imported but never used',
        explanation: 'The import adds noise and suggests a session token was meant to be issued.',
        suggestion: 'Remove it, or sign a token before responding.',
        fix: "// delete: import jwt from 'jsonwebtoken'",
      },
    ],
  },
  {
    id: 'r2', repo: 'CampusConnect', number: 17, title: 'Show order history page', author: 'sara-codes',
    status: 'completed', updated: '2 hours ago', file: 'src/pages/Orders.tsx', code: ordersCode,
    findings: [
      {
        id: 'f4', severity: 'warning', source: 'AI review', line: 10, title: 'The request repeats on every render',
        explanation: 'The effect has no dependency list, so each state update starts another request.',
        suggestion: 'Add an empty dependency list so it runs once when the page opens.',
        fix: '}, [])',
      },
    ],
  },
  { id: 'r3', repo: 'CodePilot AI', number: 43, title: 'Rate limit the checkout route', author: 'ali-dev', status: 'running', updated: 'just now', file: '', code: '', findings: [] },
  { id: 'r4', repo: 'PaperMind-AI', number: 40, title: 'Upgrade payment client', author: 'sara-codes', status: 'failed', updated: 'yesterday', file: '', code: '', findings: [] },
]
