import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  GitFork,
  FolderKanban,
  ClipboardCheck,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  CheckSquare,
  Eye,
  ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/contexts/AuthContext'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import type { UserRole } from '@/types/database'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
  roles: UserRole[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={18} />, roles: ['admin', 'team_lead', 'employee', 'auditor'] },
  { label: 'Standards Library', href: '/library', icon: <BookOpen size={18} />, roles: ['admin', 'team_lead'] },
  { label: 'Gap Analysis', href: '/gap-analysis', icon: <GitFork size={18} />, roles: ['admin'] },
  { label: 'Projects', href: '/projects', icon: <FolderKanban size={18} />, roles: ['admin', 'team_lead'] },
  { label: 'Audits', href: '/audits', icon: <ClipboardCheck size={18} />, roles: ['admin', 'auditor'] },
  { label: 'My Tasks', href: '/my/tasks', icon: <CheckSquare size={18} />, roles: ['employee', 'team_lead'] },
  { label: 'Team', href: '/team', icon: <Users size={18} />, roles: ['admin'] },
  { label: 'Reports', href: '/reports', icon: <BarChart3 size={18} />, roles: ['admin'] },
  { label: 'Portal', href: '/portal', icon: <Eye size={18} />, roles: ['admin'] },
  { label: 'Settings', href: '/settings', icon: <Settings size={18} />, roles: ['admin', 'team_lead', 'employee', 'auditor'] },
]

export function AppShell() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const role = profile?.role ?? 'employee'
  const visibleNav = navItems.filter((item) => item.roles.includes(role))

  async function handleSignOut() {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={cn(
          'flex flex-col bg-white border-r border-[var(--color-border)] transition-all duration-200 shrink-0',
          sidebarOpen ? 'w-60' : 'w-16'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)] h-14">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--color-primary)] text-white font-bold text-sm shrink-0">
            N
          </div>
          {sidebarOpen && (
            <span className="font-semibold text-[var(--color-foreground)] truncate">NORMUX</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] transition-colors"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Org name */}
        {sidebarOpen && profile?.org_id && (
          <div className="px-4 py-2 text-xs text-[var(--color-muted-foreground)] truncate border-b border-[var(--color-border)]">
            {/* Will be populated with org name */}
            Organisation
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {visibleNav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  isActive
                    ? 'bg-blue-50 text-[var(--color-primary)] font-medium'
                    : 'text-[var(--color-muted-foreground)] hover:bg-gray-100 hover:text-[var(--color-foreground)]'
                )
              }
            >
              <span className="shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User menu */}
        <div className="border-t border-[var(--color-border)] p-2">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Avatar className="h-7 w-7 shrink-0">
              <AvatarFallback className="text-xs bg-blue-100 text-blue-700">
                {getInitials(profile?.full_name ?? 'U')}
              </AvatarFallback>
            </Avatar>
            {sidebarOpen && (
              <>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium truncate">{profile?.full_name}</p>
                  <p className="text-xs text-[var(--color-muted-foreground)] capitalize truncate">{role.replace('_', ' ')}</p>
                </div>
                <ChevronDown size={14} className="shrink-0 text-[var(--color-muted-foreground)]" />
              </>
            )}
          </button>
          {userMenuOpen && sidebarOpen && (
            <div className="mt-1 rounded-lg border border-[var(--color-border)] bg-white shadow-md overflow-hidden">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-destructive)] hover:bg-red-50 transition-colors"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
