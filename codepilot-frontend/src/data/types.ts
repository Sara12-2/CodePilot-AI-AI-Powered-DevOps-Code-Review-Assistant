export type Severity = 'critical' | 'warning' | 'info'
export type ReviewStatus = 'completed' | 'running' | 'failed'

export interface Repository {
  id: string
  name: string
  language: 'TypeScript' | 'JavaScript'
  openPulls: number
  files: number
  description: string
  stars: number
  branches: number
  updated: string
  mine: boolean
  favorite: boolean
  indexed: boolean
}

export interface Finding {
  id: string
  severity: Severity
  source: 'Semgrep' | 'ESLint' | 'AI review'
  title: string
  line: number
  explanation: string
  suggestion: string
  fix: string
}

export interface Review {
  id: string
  repo: string
  number: number
  title: string
  author: string
  status: ReviewStatus
  updated: string
  file: string
  code: string
  findings: Finding[]
}
