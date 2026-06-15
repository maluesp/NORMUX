import { PageHeader } from '@/components/layout/PageHeader'
import { Construction } from 'lucide-react'

interface ComingSoonProps {
  title: string
  description?: string
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <div className="flex flex-col items-center justify-center py-32 text-center px-8">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-4">
          <Construction size={28} className="text-amber-500" />
        </div>
        <h2 className="text-lg font-semibold">Coming soon</h2>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] max-w-xs">
          This section is being built. Check back soon!
        </p>
      </div>
    </div>
  )
}
