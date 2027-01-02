import { Bot, Check, Loader, MessageSquareText, ScanSearch, Webhook, X } from 'lucide-react'
import type { ReviewStatus } from '../data/types'

const steps = [
  { label: 'Received', icon: Webhook },
  { label: 'Scanned', icon: ScanSearch },
  { label: 'AI review', icon: Bot },
  { label: 'Commented', icon: MessageSquareText },
]

// Shows where a pull request is on its way from webhook to comment.
export default function Pipeline({ status }: { status: ReviewStatus }) {
  const done = { completed: 4, running: 2, queued: 1, failed: 1 }[status]
  return (
    <ol className="grid grid-cols-4 rounded-lg bg-petrol p-4 text-white">
      {steps.map(({ label, icon: Icon }, i) => {
        const isDone = i < done
        const isCurrent = i === done
        const Mark = isDone ? Check : isCurrent && status === 'failed' ? X : isCurrent && status === 'running' ? Loader : Icon
        return (
          <li key={label} className="relative flex flex-col items-center gap-2 text-center text-xs sm:text-sm">
            {i > 0 && <span className={`absolute right-1/2 top-4 h-0.5 w-full ${i <= done ? 'bg-mint' : 'bg-white/15'}`} />}
            <span className={`relative z-10 grid size-8 place-items-center rounded-full ${isDone ? 'bg-mint text-petrol' : isCurrent && status === 'failed' ? 'bg-critical' : 'bg-[#25424b]'}`}>
              <Mark size={16} />
            </span>
            <span className={isDone ? '' : 'text-slate-300'}>{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
