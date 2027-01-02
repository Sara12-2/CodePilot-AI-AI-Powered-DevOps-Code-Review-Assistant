import { CodeXml } from 'lucide-react'

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-11 place-items-center rounded-xl bg-brand text-white"><CodeXml size={24} /></span>
      <span>
        <span className="block font-display text-xl font-bold leading-tight">CodePilot AI</span>
        <span className="block text-xs opacity-70">Review. Understand. Improve.</span>
      </span>
    </span>
  )
}
