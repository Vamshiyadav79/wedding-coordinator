import { useState } from 'react'
import { PLANS, createCheckout } from '../lib/stripe'
import { supabase } from '../lib/supabase'

export default function PricingPage() {
  const [loading, setLoading] = useState(null)

  const handleCheckout = async (priceId) => {
    setLoading(priceId)
    try {
      await createCheckout(priceId)
    } catch (err) {
      alert('Error creating checkout: ' + err.message)
      setLoading(null)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#FFFCF8',
      fontFamily: "'DM Sans', sans-serif", padding: '40px 20px',
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@400;500;600&display=swap');`}</style>

      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 600,
            color: '#3E2723', marginBottom: 8,
          }}>
            Choose your plan
          </h1>
          <p style={{ fontSize: 15, color: '#8B7355', maxWidth: 500, margin: '0 auto' }}>
            Start with a 14-day free trial. No credit card required until trial ends.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20, marginBottom: 40,
        }}>
          {PLANS.map(plan => (
            <div key={plan.name} style={{
              background: 'white', borderRadius: 16, padding: 32,
              border: plan.popular ? '2px solid #8B4513' : '1px solid #E8DDD0',
              position: 'relative',
            }}>
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                  background: '#8B4513', color: 'white', fontSize: 11, fontWeight: 600,
                  padding: '4px 16px', borderRadius: 20, letterSpacing: 0.5,
                }}>
                  MOST POPULAR
                </div>
              )}

              <h3 style={{
                fontFamily: "'Playfair Display', serif", fontSize: 20,
                color: '#3E2723', marginBottom: 8,
              }}>
                {plan.name}
              </h3>

              <div style={{ marginBottom: 24 }}>
                <span style={{ fontSize: 36, fontWeight: 600, color: '#3E2723' }}>${plan.price}</span>
                <span style={{ fontSize: 14, color: '#8B7355' }}>/month</span>
              </div>

              <ul style={{ listStyle: 'none', marginBottom: 28 }}>
                {plan.features.map(f => (
                  <li key={f} style={{
                    fontSize: 14, color: '#6D5D4E', padding: '6px 0',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ color: '#4CAF50', fontSize: 16 }}>&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button onClick={() => handleCheckout(plan.priceId)}
                disabled={loading === plan.priceId}
                style={{
                  width: '100%', padding: '12px 0', border: 'none', borderRadius: 8,
                  fontSize: 15, fontWeight: 500, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                  background: plan.popular ? '#8B4513' : 'white',
                  color: plan.popular ? 'white' : '#8B4513',
                  border: plan.popular ? 'none' : '1px solid #8B4513',
                  opacity: loading === plan.priceId ? 0.7 : 1,
                }}>
                {loading === plan.priceId ? 'Loading...' : 'Start free trial'}
              </button>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#A0927E' }}>
          <span onClick={handleLogout} style={{ cursor: 'pointer', textDecoration: 'underline' }}>
            Sign out
          </span>
        </p>
      </div>
    </div>
  )
}
