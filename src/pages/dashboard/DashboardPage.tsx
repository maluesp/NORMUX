import { useAuth } from '@/contexts/AuthContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FolderKanban, CheckSquare, ClipboardCheck, TrendingUp } from 'lucide-react'

const stats = [
  { label: 'Active Standards', value: '0', icon: <FolderKanban size={20} />, color: 'text-blue-600 bg-blue-50' },
  { label: 'Open Tasks', value: '0', icon: <CheckSquare size={20} />, color: 'text-amber-600 bg-amber-50' },
  { label: 'Upcoming Audits', value: '0', icon: <ClipboardCheck size={20} />, color: 'text-purple-600 bg-purple-50' },
  { label: 'Avg. Compliance', value: '—', icon: <TrendingUp size={20} />, color: 'text-green-600 bg-green-50' },
]

export function DashboardPage() {
  const { profile } = useAuth()

  return (
    <div>
      <PageHeader
        title={`Good morning, ${profile?.full_name?.split(' ')[0] ?? 'there'} 👋`}
        description="Here's what's happening across your standards programme."
      />

      <div className="p-8 space-y-8">
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-muted-foreground)]">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-2.5 rounded-lg ${stat.color}`}>{stat.icon}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty states */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <FolderKanban size={36} className="text-[var(--color-muted-foreground)] opacity-40 mb-3" />
                <p className="text-sm text-[var(--color-muted-foreground)]">No active projects yet.</p>
                <p className="text-xs text-[var(--color-muted-foreground)] mt-1">
                  Browse the Standards Library to get started.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Recent Activity</CardTitle>
                <Badge variant="secondary">0 events</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <TrendingUp size={36} className="text-[var(--color-muted-foreground)] opacity-40 mb-3" />
                <p className="text-sm text-[var(--color-muted-foreground)]">Activity will appear here.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
