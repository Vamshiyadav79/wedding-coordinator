import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      })
      if (error) setError(error.message)
      else setMessage('Check your email for the confirmation link!')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#FFFCF8', fontFamily: "'DM Sans', sans-serif",
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@400;500;600&display=swap');`}</style>
      <div style={{
        width: '100%', maxWidth: 420, padding: 40, background: 'white',
        borderRadius: 16, border: '1px solid #E8DDD0',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 600,
            color: '#3E2723', marginBottom: 8,
          }}>
            EventFlow
          </h1>
          <p style={{ fontSize: 14, color: '#8B7355' }}>
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, color: '#6D5D4E', marginBottom: 6 }}>Full name</label>
              <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required
                style={{
                  width: '100%', padding: '10px 14px', border: '1px solid #D4C5B5',
                  borderRadius: 8, fontSize: 14, background: '#FAF6F1', outline: 'none',
                  fontFamily: "'DM Sans', sans-serif",
                }} />
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#6D5D4E', marginBottom: 6 }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              style={{
                width: '100%', padding: '10px 14px', border: '1px solid #D4C5B5',
                borderRadius: 8, fontSize: 14, background: '#FAF6F1', outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }} />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 13, color: '#6D5D4E', marginBottom: 6 }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              minLength={6}
              style={{
                width: '100%', padding: '10px 14px', border: '1px solid #D4C5B5',
                borderRadius: 8, fontSize: 14, background: '#FAF6F1', outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }} />
          </div>

          {error && (
            <div style={{
              padding: '10px 14px', background: '#FBE9E7', color: '#BF360C',
              borderRadius: 8, fontSize: 13, marginBottom: 16,
            }}>{error}</div>
          )}

          {message && (
            <div style={{
              padding: '10px 14px', background: '#E8F5E9', color: '#2E7D32',
              borderRadius: 8, fontSize: 13, marginBottom: 16,
            }}>{message}</div>
          )}

          <button type="submit" disabled={loading}
            style={{
              width: '100%', padding: '12px 0', background: '#8B4513', color: 'white',
              border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: 'pointer',
              opacity: loading ? 0.7 : 1, fontFamily: "'DM Sans', sans-serif",
            }}>
            {loading ? 'Please wait...' : (isSignUp ? 'Create account' : 'Sign in')}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#8B7355' }}>
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span onClick={() => { setIsSignUp(!isSignUp); setError(null); setMessage(null) }}
            style={{ color: '#8B4513', cursor: 'pointer', fontWeight: 500 }}>
            {isSignUp ? 'Sign in' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  )
}
