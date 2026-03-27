import { loadStripe } from '@stripe/stripe-js'
import { supabase } from './supabase'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export const PLANS = [
  {
    name: 'Starter',
    price: 9,
    priceId: import.meta.env.VITE_STRIPE_STARTER_PRICE_ID,
    description: 'Perfect for getting started',
    features: [
      'Up to 3 active events',
      'Unlimited vendors',
      'Timeline builder',
      'Budget tracker',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: 24,
    priceId: import.meta.env.VITE_STRIPE_PRO_PRICE_ID,
    popular: true,
    description: 'For professional event planners',
    features: [
      'Unlimited events',
      'Unlimited vendors',
      'Client portal magic links',
      'Day-of dashboard',
      'Real-time collaboration',
      'Priority support',
      'Advanced analytics',
    ],
  },
]

export async function createCheckout(priceId) {
  const { data: { session } } = await supabase.auth.getSession()

  const { data, error } = await supabase.functions.invoke('create-checkout', {
    body: {
      priceId,
      email: session.user.email,
      userId: session.user.id,
    },
  })

  if (error) throw error

  const stripe = await stripePromise
  await stripe.redirectToCheckout({ sessionId: data.sessionId })
}

export async function openBillingPortal() {
  const { data: { session } } = await supabase.auth.getSession()

  const { data, error } = await supabase.functions.invoke('create-portal', {
    body: { email: session.user.email },
  })

  if (error) throw error
  window.location.href = data.url
}
