import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) {
        fetchUserProfile(session.user.id)
      } else {
        setLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session)
        if (session) {
          await fetchUserProfile(session.user.id)
        } else {
          setUserProfile(null)
          setLoading(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()

    if (data) {
      setUserProfile(data)
    } else if (!error) {
      const newProfile = {
        id: userId,
        email: session?.user?.email || '',
        full_name: session?.user?.user_metadata?.full_name || '',
        trial_ends_at: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        subscription_status: 'trial',
        subscription_tier: 'professional',
      }

      const { data: created } = await supabase
        .from('user_profiles')
        .insert(newProfile)
        .select()
        .single()

      if (created) setUserProfile(created)
    }
    setLoading(false)
  }

  const isTrialActive = () => {
    if (!userProfile) return false
    if (userProfile.subscription_status === 'active') return false
    return new Date(userProfile.trial_ends_at) > new Date()
  }

  const hasAccess = () => {
    if (!userProfile) return false
    return userProfile.subscription_status === 'active' || isTrialActive()
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setSession(null)
    setUserProfile(null)
  }

  return (
    <AuthContext.Provider value={{
      session,
      userProfile,
      loading,
      isTrialActive,
      hasAccess,
      signOut,
      refreshProfile: () => session && fetchUserProfile(session.user.id)
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
