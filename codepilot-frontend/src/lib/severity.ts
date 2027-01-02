import { CircleAlert, Info, TriangleAlert } from 'lucide-react'

export const severity = {
  critical: { label: 'Critical', icon: CircleAlert, text: 'text-critical', bg: 'bg-critical' },
  warning: { label: 'Warning', icon: TriangleAlert, text: 'text-warning', bg: 'bg-marker' },
  info: { label: 'Note', icon: Info, text: 'text-cobalt', bg: 'bg-cobalt' },
}
