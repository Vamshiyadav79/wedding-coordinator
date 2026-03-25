import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import PricingPage from './components/PricingPage'
import WeddingCoordinator from './wedding-coordinator'

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hasSubscription, setHasSubscription] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    )

    return () => subscription.unsubscribe()
  }, [])

  // Check URL for success param (returning from Stripe checkout)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('success') === 'true') {
      setHasSubscription(true)
      window.history.replaceState({}, '', '/')
    }
  }, [])

  if (loading) return null
  if (!session) return <Auth />

  // Show pricing unless they subscribed
  // TIP: During development, change "false" to "true" below to skip pricing
  // and go straight to the app:
  //   const [hasSubscription, setHasSubscription] = useState(true)
  if (!hasSubscription) return <PricingPage />

  return <WeddingCoordinator session={session} />
}
