import { GitPullRequestArrow } from 'lucide-react'

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-bold">
      <span className="grid size-8 place-items-center rounded-lg bg-marker text-ink"><GitPullRequestArrow size={18} /></span>
      CodePilot AI
    </span>
  )
}
