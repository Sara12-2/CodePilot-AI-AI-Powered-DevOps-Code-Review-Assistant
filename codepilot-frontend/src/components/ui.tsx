import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck, CircleX, Clock, Info, LoaderCircle, TriangleAlert } from 'lucide-react'
import type { ReviewStatus, Severity } from '../data/types'

export function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-1 text-muted">{text}</p>
    </header>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-line bg-white ${className}`}>{children}</section>
}

const severity = {
  critical: { label: 'Critical', icon: CircleAlert, style: 'bg-critical-soft text-critical' },
  warning: { label: 'Warning', icon: TriangleAlert, style: 'bg-warning-soft text-warning' },
  info: { label: 'Note', icon: Info, style: 'bg-info-soft text-info' },
}

export function SeverityBadge({ level }: { level: Severity }) {
  const { label, icon: Icon, style } = severity[level]
  return <span className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${style}`}><Icon size={13} />{label}</span>
}

const status = {
  completed: { label: 'Completed', icon: CircleCheck, style: 'text-brand' },
  running: { label: 'Reviewing', icon: LoaderCircle, style: 'text-info' },
  queued: { label: 'Queued', icon: Clock, style: 'text-muted' },
  failed: { label: 'Failed', icon: CircleX, style: 'text-critical' },
}

export function StatusLabel({ value }: { value: ReviewStatus }) {
  const { label, icon: Icon, style } = status[value]
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${style}`}>
      <Icon size={16} className={value === 'running' ? 'motion-safe:animate-spin' : ''} />
      {label}
    </span>
  )
}
