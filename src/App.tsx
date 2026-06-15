import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { AppShell } from '@/components/layout/AppShell'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { LibraryPage } from '@/pages/library/LibraryPage'
import { ComingSoon } from '@/pages/ComingSoon'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 5, retry: 1 },
  },
})

function Spinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth()
  if (loading) return <Spinner />
  if (!session) return <Navigate to="/login" replace />
  return <>{children}</>
}

function AppRoutes() {
  const { session, loading } = useAuth()
  if (loading) return <Spinner />

  return (
    <Routes>
      <Route path="/login" element={session ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route path="/register" element={session ? <Navigate to="/dashboard" replace /> : <RegisterPage />} />
      <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/library/:id" element={<ComingSoon title="Standard Detail" description="Clauses and requirements." />} />
        <Route path="/gap-analysis" element={<ComingSoon title="Gap Analysis" description="Run a structured assessment against a standard." />} />
        <Route path="/projects" element={<ComingSoon title="Projects" description="Manage standard deployment projects." />} />
        <Route path="/projects/:id" element={<ComingSoon title="Project Detail" />} />
        <Route path="/audits" element={<ComingSoon title="Audits" description="Schedule and manage internal audits." />} />
        <Route path="/audits/:id" element={<ComingSoon title="Audit Workbench" />} />
        <Route path="/my/tasks" element={<ComingSoon title="My Tasks" description="Tasks assigned to you." />} />
        <Route path="/team" element={<ComingSoon title="Team" description="Manage users and departments." />} />
        <Route path="/reports" element={<ComingSoon title="Reports" description="Compliance trends and analytics." />} />
        <Route path="/portal" element={<ComingSoon title="Customer Portal" description="Standards tracking overview." />} />
        <Route path="/settings" element={<ComingSoon title="Settings" description="Organisation profile and preferences." />} />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
