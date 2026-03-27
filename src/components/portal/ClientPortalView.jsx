import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import Card from '../ui/Card'
import { Sparkles, DollarSign, Users, Calendar, CircleCheck as CheckCircle2, Clock } from 'lucide-react'

export default function ClientPortalView({ token }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [portalData, setPortalData] = useState(null)

  useEffect(() => {
    loadPortalData()
  }, [token])

  const loadPortalData = async () => {
    try {
      const { data: portal, error: portalError } = await supabase
        .from('client_portal_links')
        .select('*')
        .eq('token', token)
        .eq('is_active', true)
        .maybeSingle()

      if (portalError) throw portalError
      if (!portal) throw new Error('Portal link not found or inactive')

      if (new Date(portal.expires_at) < new Date()) {
        throw new Error('This portal link has expired')
      }

      await supabase
        .from('client_portal_links')
        .update({ last_accessed_at: new Date().toISOString() })
        .eq('id', portal.id)

      const { data: event } = await supabase
        .from('events')
        .select('*')
        .eq('id', portal.event_id)
        .single()

      const { data: vendors } = await supabase
        .from('vendors')
        .select('*')
        .eq('event_id', portal.event_id)
        .order('created_at')

      const { data: timeline } = await supabase
        .from('timeline_events')
        .select('*')
        .eq('event_id', portal.event_id)
        .order('time')

      setPortalData({
        portal,
        event,
        vendors: vendors || [],
        timeline: timeline || [],
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary animate-pulse mx-auto mb-4" />
          <p className="text-light-text-secondary dark:text-dark-text-secondary">Loading your event...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Portal Not Available</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">{error}</p>
        </Card>
      </div>
    )
  }

  const { portal, event, vendors, timeline } = portalData

  const totalBudget = vendors.reduce((sum, v) => sum + (parseFloat(v.contract_total) || 0), 0)
  const totalPaid = vendors.reduce((sum, v) => sum + (parseFloat(v.amount_paid) || 0), 0)
  const confirmedVendors = vendors.filter(v => v.status === 'confirmed').length

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <header className="bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{event.event_name}</h1>
              <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                Event Portal for {portal.client_name}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Total Budget</p>
                <p className="text-2xl font-bold">${totalBudget.toFixed(0)}</p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  ${totalPaid.toFixed(0)} paid ({Math.round((totalPaid / totalBudget) * 100)}%)
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Vendors</p>
                <p className="text-2xl font-bold">{vendors.length}</p>
                <p className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary">
                  {confirmedVendors} confirmed
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Event Date</p>
                <p className="text-2xl font-bold">
                  {event.event_date
                    ? new Date(event.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                    : 'TBD'}
                </p>
                <p className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary">
                  {event.event_type || 'Special Event'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Vendors</h2>
            <div className="space-y-3">
              {vendors.map((vendor) => (
                <Card key={vendor.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{vendor.name}</h3>
                        {vendor.status === 'confirmed' && (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                      <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-2">
                        {vendor.category}
                      </p>
                      {vendor.contact_name && (
                        <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                          Contact: {vendor.contact_name}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        ${parseFloat(vendor.contract_total || 0).toFixed(0)}
                      </p>
                      <p className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary">
                        ${parseFloat(vendor.amount_paid || 0).toFixed(0)} paid
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Timeline</h2>
            <div className="space-y-2">
              {timeline.map((item) => (
                <Card key={item.id} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-brand-primary">
                        {formatTime(item.time)}
                      </span>
                      {item.is_completed && (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                    <p className="text-light-text-primary dark:text-dark-text-primary">
                      {item.label}
                    </p>
                    {item.assigned_to && (
                      <p className="text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                        {item.assigned_to}
                      </p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <Card className="mt-8 bg-light-elevated dark:bg-dark-elevated text-center">
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            This is a read-only view of your event. For questions or changes, please contact your event planner.
          </p>
        </Card>
      </main>
    </div>
  )
}

function formatTime(time) {
  const [hours, minutes] = time.split(':')
  const h = parseInt(hours)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const displayHour = h > 12 ? h - 12 : h || 12
  return `${displayHour}:${minutes} ${ampm}`
}
