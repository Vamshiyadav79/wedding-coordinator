import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { PLANS, createCheckout } from '../../lib/stripe'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { CircleCheck as CheckCircle2, Sparkles, X } from 'lucide-react'

export default function PricingPage() {
  const { signOut, userProfile } = useAuth()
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

  const daysRemaining = userProfile?.trial_ends_at
    ? Math.max(0, Math.ceil((new Date(userProfile.trial_ends_at) - new Date()) / (1000 * 60 * 60 * 24)))
    : 0

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            {daysRemaining > 0 ? `${daysRemaining} days left in your trial` : 'Choose your plan'}
          </div>

          <h1 className="text-5xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Continue with a paid plan after your trial ends. Cancel anytime.
          </p>

          <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl inline-flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            <div className="text-left">
              <p className="font-semibold text-green-900 dark:text-green-100">14-Day Free Trial Active</p>
              <p className="text-sm text-green-700 dark:text-green-300">No credit card required until trial ends</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${plan.popular ? 'ring-2 ring-brand-primary shadow-premium-lg' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-semibold rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mb-4">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-light-text-secondary dark:text-dark-text-secondary">/month</span>
                </div>
                <p className="text-light-text-secondary dark:text-dark-text-secondary">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
                onClick={() => handleCheckout(plan.priceId)}
                loading={loading === plan.priceId}
                disabled={loading && loading !== plan.priceId}
              >
                {daysRemaining > 0 ? 'Select Plan' : 'Start Trial & Subscribe'}
              </Button>

              <p className="text-xs text-center text-light-text-tertiary dark:text-dark-text-tertiary mt-4">
                {daysRemaining > 0
                  ? 'Billing starts after trial ends'
                  : 'Includes 14-day free trial'}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={signOut}
            className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary hover:text-light-text-secondary dark:hover:text-dark-text-secondary transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}
