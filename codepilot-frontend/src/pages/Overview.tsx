import { CircleAlert, FolderGit2, GitPullRequest, TriangleAlert } from 'lucide-react'
import ReviewList from '../components/ReviewList'
import { PageHeader, Panel } from '../components/ui'
import { repositories, reviews } from '../data/demo'

export default function Overview() {
  const findings = reviews.flatMap((r) => r.findings)
  const stats = [
    { label: 'Connected repositories', value: repositories.length, icon: FolderGit2, color: 'text-brand' },
    { label: 'Pull requests reviewed', value: reviews.filter((r) => r.status === 'completed').length, icon: GitPullRequest, color: 'text-brand' },
    { label: 'Critical findings', value: findings.filter((f) => f.severity === 'critical').length, icon: CircleAlert, color: 'text-critical' },
    { label: 'Warnings', value: findings.filter((f) => f.severity === 'warning').length, icon: TriangleAlert, color: 'text-warning' },
  ]
  return (
    <>
      <PageHeader title="Overview" text="What needs your attention across your repositories." />
      <Panel className="mb-8 grid grid-cols-2 gap-px overflow-hidden bg-line lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white p-4">
            <Icon size={20} className={color} />
            <p className="mt-3 text-3xl font-semibold">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </div>
        ))}
      </Panel>
      <h2 className="mb-3 text-lg font-semibold">Recent reviews</h2>
      <ReviewList items={reviews} />
    </>
  )
}
