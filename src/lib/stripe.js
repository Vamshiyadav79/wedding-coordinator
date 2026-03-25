import { loadStripe } from '@stripe/stripe-js'
import { supabase } from './supabase'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

export const PLANS = [
  {
    name: 'Starter',
    price: 7,
    priceId: import.meta.env.VITE_STRIPE_STARTER_PRICE_ID,
    features: ['1 active event', '5 vendors', 'Timeline builder', 'Budget tracker'],
  },
  {
    name: 'Professional',
    price: 12,
    priceId: import.meta.env.VITE_STRIPE_PRO_PRICE_ID,
    popular: true,
    features: ['5 active events', 'Unlimited vendors', 'Timeline builder', 'Budget tracker', 'Vendor messaging', 'Day-of dashboard'],
  },
  {
    name: 'Business',
    price: 19,
    priceId: import.meta.env.VITE_STRIPE_BUSINESS_PRICE_ID,
    features: ['Unlimited events', 'Unlimited vendors', 'All features', 'SMS reminders', 'Priority support', 'Team members'],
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
