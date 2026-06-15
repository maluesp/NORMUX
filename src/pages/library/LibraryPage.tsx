import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Standard } from '@/types/database'
import { Search, ArrowRight, BookOpen } from 'lucide-react'

const CATEGORY_COLORS: Record<string, string> = {
  Quality: 'bg-blue-100 text-blue-700',
  Environment: 'bg-green-100 text-green-700',
  'Information Security': 'bg-purple-100 text-purple-700',
  Privacy: 'bg-pink-100 text-pink-700',
  Safety: 'bg-orange-100 text-orange-700',
}

export function LibraryPage() {
  const navigate = useNavigate()
  const [standards, setStandards] = useState<Standard[]>([])
  const [filtered, setFiltered] = useState<Standard[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('standards')
      .select('*')
      .order('title')
      .then(({ data }) => {
        setStandards(data ?? [])
        setFiltered(data ?? [])
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(
      standards.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          (s.category?.toLowerCase() ?? '').includes(q)
      )
    )
  }, [search, standards])

  return (
    <div>
      <PageHeader
        title="Standards Library"
        description="Browse international standards and frameworks."
        actions={
          <Button onClick={() => navigate('/gap-analysis')}>
            Run Gap Analysis
          </Button>
        }
      />

      <div className="p-8 space-y-6">
        {/* Search */}
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
          <Input
            placeholder="Search standards…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-44 rounded-xl bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <BookOpen size={40} className="text-[var(--color-muted-foreground)] opacity-40 mb-3" />
            <p className="text-[var(--color-muted-foreground)]">No standards found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((std) => (
              <Card
                key={std.id}
                className="hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => navigate(`/library/${std.id}`)}
              >
                <CardContent className="p-6 flex flex-col gap-3 h-full">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--color-muted-foreground)]">
                      {std.code}
                    </span>
                    <Badge
                      className={CATEGORY_COLORS[std.category] ?? 'bg-gray-100 text-gray-700'}
                      variant="outline"
                    >
                      {std.category}
                    </Badge>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[var(--color-foreground)] leading-snug">{std.title}</h3>
                    {std.description && (
                      <p className="mt-1.5 text-sm text-[var(--color-muted-foreground)] line-clamp-2">
                        {std.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    {std.version && (
                      <span className="text-xs text-[var(--color-muted-foreground)]">v{std.version}</span>
                    )}
                    <ArrowRight
                      size={16}
                      className="ml-auto text-[var(--color-muted-foreground)] group-hover:text-[var(--color-primary)] transition-colors"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
