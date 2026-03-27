import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'
import ThemeToggle from '../ui/ThemeToggle'
import { Sparkles, Calendar, Users, DollarSign, Clock, CircleCheck as CheckCircle2, ArrowRight, Link2, Eye, Shield, Zap, Star } from 'lucide-react'

export default function LandingPage({ onGetStarted }) {
  const { session } = useAuth()

  return (
    <div className="min-h-screen">
      <Header onGetStarted={onGetStarted} session={session} />
      <Hero onGetStarted={onGetStarted} />
      <Features />
      <MagicLinkSection />
      <Testimonials />
      <CTA onGetStarted={onGetStarted} />
      <Footer />
    </div>
  )
}

function Header({ onGetStarted, session }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-light-surface/80 dark:bg-dark-surface/80 border-b border-light-border dark:border-dark-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">EventCraft</span>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {session ? (
              <Button onClick={() => window.location.href = '/app'}>
                Go to Dashboard
              </Button>
            ) : (
              <Button onClick={onGetStarted}>
                Start Free Trial
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

function Hero({ onGetStarted }) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />

      <div className="container mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Professional Event Orchestration
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance">
            Plan Events Like a{' '}
            <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
              Professional
            </span>
          </h1>

          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary mb-8 max-w-2xl mx-auto text-balance">
            The complete platform for event planners. Manage vendors, budgets, timelines, and client communication all in one elegant workspace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button size="lg" onClick={onGetStarted}>
              Start 14-Day Free Trial
              <ArrowRight className="w-5 h-5" />
            </Button>
            <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
              No credit card required • Full Professional access
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-light-text-secondary dark:text-dark-text-secondary">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Unlimited events
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Client portals
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Real-time collaboration
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    {
      icon: Calendar,
      title: 'Timeline Builder',
      description: 'Create detailed day-of schedules with drag-and-drop simplicity. Every minute planned to perfection.',
    },
    {
      icon: Users,
      title: 'Vendor Management',
      description: 'Track all your vendors, contracts, and payments in one place. Never miss a deadline again.',
    },
    {
      icon: DollarSign,
      title: 'Budget Tracking',
      description: 'Real-time budget monitoring across all categories. Know exactly where every dollar goes.',
    },
    {
      icon: Clock,
      title: 'Day-of Dashboard',
      description: 'Execute flawlessly with a real-time checklist and quick access to all vendor contacts.',
    },
    {
      icon: Link2,
      title: 'Client Portals',
      description: 'Share private magic links with clients for real-time updates without requiring accounts.',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Bank-level encryption and security. Your events and client data are always protected.',
    },
  ]

  return (
    <section className="py-20 bg-light-elevated dark:bg-dark-elevated">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
            Professional tools designed for event planners who demand excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-premium transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-light-text-secondary dark:text-dark-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MagicLinkSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="card bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 border-brand-primary/20 p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/20 text-brand-primary rounded-full text-sm font-semibold mb-4">
                  <Zap className="w-4 h-4" />
                  Magic Link Client Portal
                </div>
                <h2 className="text-4xl font-bold mb-4">
                  Share with Clients Instantly
                </h2>
                <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6 text-lg">
                  Generate secure, private links for your clients to track budgets, vendors, and timelines in real-time. No account required for them.
                </p>
                <ul className="space-y-3">
                  {[
                    'One-click link generation',
                    'Real-time budget updates',
                    'Vendor contact information',
                    'Timeline visibility',
                    'No login required for clients',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative">
                <div className="card bg-light-surface dark:bg-dark-surface p-6 shadow-premium-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Client View</p>
                      <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">Read-only access</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                      <div className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary mb-1">Total Budget</div>
                      <div className="text-2xl font-bold">$24,500</div>
                      <div className="text-xs text-green-600 dark:text-green-400 mt-1">$18,300 paid</div>
                    </div>

                    <div className="space-y-2">
                      {['Venue', 'Photography', 'Catering'].map((vendor, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                          <span className="text-sm font-medium">{vendor}</span>
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Wedding Planner',
      content: 'EventCraft transformed how I manage events. The client portal feature alone is worth it.',
      rating: 5,
    },
    {
      name: 'James Rodriguez',
      role: 'Corporate Events',
      content: 'Finally, a tool built for professionals. The budget tracking is incredibly detailed.',
      rating: 5,
    },
    {
      name: 'Emily Chen',
      role: 'Event Coordinator',
      content: 'The 14-day trial convinced me immediately. Now I cannot imagine working without it.',
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-light-elevated dark:bg-dark-elevated">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Trusted by Professionals</h2>
          <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary">
            See what event planners are saying
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA({ onGetStarted }) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center card bg-gradient-to-br from-brand-primary to-brand-secondary text-white p-12 shadow-premium-lg">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Plan Like a Pro?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Start your 14-day free trial today. No credit card required. Full Professional access included.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={onGetStarted}
            className="bg-white hover:bg-gray-100 text-brand-primary"
          >
            Start Free Trial Now
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-12 border-t border-light-border dark:border-dark-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold">EventCraft</span>
          </div>
          <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
            © 2024 EventCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
