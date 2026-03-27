import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import ThemeToggle from '../ui/ThemeToggle'
import Button from '../ui/Button'
import {
  LayoutDashboard,
  Calendar,
  Users,
  DollarSign,
  Clock,
  Link2,
  Menu,
  X,
  LogOut,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timeline', label: 'Timeline', icon: Calendar },
  { id: 'vendors', label: 'Vendors', icon: Users },
  { id: 'budget', label: 'Budget', icon: DollarSign },
  { id: 'dayof', label: 'Day-of', icon: Clock },
  { id: 'portal', label: 'Client Portal', icon: Link2 },
]

export default function DashboardLayout({ children, currentPage, onNavigate }) {
  const { signOut, userProfile, isTrialActive } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const trialDays = userProfile?.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(userProfile.trial_ends_at) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0

  return (
    <div className="min-h-screen flex">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border transform transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-light-border dark:border-dark-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">EventCraft</span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-light-elevated dark:hover:bg-dark-elevated rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isTrialActive() && trialDays > 0 && (
              <div className="mt-4 p-3 bg-brand-primary/10 text-brand-primary rounded-lg text-sm">
                <p className="font-semibold">Trial: {trialDays} days left</p>
                <p className="text-xs opacity-80">Enjoying EventCraft?</p>
              </div>
            )}
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-brand-primary text-white'
                      : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="p-4 border-t border-light-border dark:border-dark-border space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={signOut}
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-light-surface/80 dark:bg-dark-surface/80 border-b border-light-border dark:border-dark-border">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-light-elevated dark:hover:bg-dark-elevated rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-4">
              {userProfile && (
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium">{userProfile.full_name || 'User'}</p>
                  <p className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary">
                    {userProfile.email}
                  </p>
                </div>
              )}
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
