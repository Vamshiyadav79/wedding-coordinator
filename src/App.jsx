import { useState, useEffect } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import LandingPage from './components/landing/LandingPage'
import AuthPage from './components/auth/AuthPage'
import PricingPage from './components/pricing/PricingPage'
import DashboardLayout from './components/dashboard/DashboardLayout'
import DashboardPage from './components/dashboard/DashboardPage'
import ClientPortalManager from './components/portal/ClientPortalManager'
import ClientPortalView from './components/portal/ClientPortalView'
import { supabase } from './lib/supabase'

function AppContent() {
  const { session, loading, hasAccess, userProfile } = useAuth()
  const [showLanding, setShowLanding] = useState(true)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [currentEvent, setCurrentEvent] = useState(null)

  const portalToken = window.location.pathname.startsWith('/portal/')
    ? window.location.pathname.split('/portal/')[1]
    : null

  useEffect(() => {
    if (session) {
      loadOrCreateEvent()
    }
  }, [session])

  const loadOrCreateEvent = async () => {
    if (!session) return

    let { data } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', session.user.id)
      .limit(1)
      .maybeSingle()

    if (!data) {
      const { data: newEvent } = await supabase
        .from('events')
        .insert({
          user_id: session.user.id,
          event_name: 'My Event',
        })
        .select()
        .single()

      data = newEvent
    }

    setCurrentEvent(data)
  }

  if (portalToken) {
    return <ClientPortalView token={portalToken} />
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary animate-pulse mx-auto mb-4" />
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    if (showLanding) {
      return <LandingPage onGetStarted={() => setShowLanding(false)} />
    }
    return <AuthPage />
  }

  if (!hasAccess()) {
    return <PricingPage />
  }

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {currentPage === 'dashboard' && <DashboardPage eventId={currentEvent?.id} />}
      {currentPage === 'portal' && <ClientPortalManager eventId={currentEvent?.id} />}
      {currentPage === 'timeline' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-2">Timeline</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Coming soon</p>
        </div>
      )}
      {currentPage === 'vendors' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-2">Vendors</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Coming soon</p>
        </div>
      )}
      {currentPage === 'budget' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-2">Budget</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Coming soon</p>
        </div>
      )}
      {currentPage === 'dayof' && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-2">Day-of Dashboard</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Coming soon</p>
        </div>
      )}
    </DashboardLayout>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  )
}
