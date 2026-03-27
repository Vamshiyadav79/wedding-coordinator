import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import Card from '../ui/Card'
import { Calendar, Users, DollarSign, TrendingUp, Sparkles } from 'lucide-react'

export default function DashboardPage({ eventId }) {
  const { userProfile } = useAuth()
  const [stats, setStats] = useState({
    totalVendors: 0,
    confirmedVendors: 0,
    totalBudget: 0,
    amountPaid: 0,
    timelineItems: 0,
    completedItems: 0,
  })

  useEffect(() => {
    if (eventId) {
      loadStats()
    }
  }, [eventId])

  const loadStats = async () => {
    const [vendorsRes, timelineRes] = await Promise.all([
      supabase.from('vendors').select('*').eq('event_id', eventId),
      supabase.from('timeline_events').select('*').eq('event_id', eventId),
    ])

    const vendors = vendorsRes.data || []
    const timeline = timelineRes.data || []

    setStats({
      totalVendors: vendors.length,
      confirmedVendors: vendors.filter(v => v.status === 'confirmed').length,
      totalBudget: vendors.reduce((sum, v) => sum + (parseFloat(v.contract_total) || 0), 0),
      amountPaid: vendors.reduce((sum, v) => sum + (parseFloat(v.amount_paid) || 0), 0),
      timelineItems: timeline.length,
      completedItems: timeline.filter(t => t.is_completed).length,
    })
  }

  const statCards = [
    {
      label: 'Total Budget',
      value: `$${Math.round(stats.totalBudget).toLocaleString()}`,
      subtext: `$${Math.round(stats.amountPaid).toLocaleString()} paid`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
    },
    {
      label: 'Vendors',
      value: `${stats.confirmedVendors}/${stats.totalVendors}`,
      subtext: 'confirmed',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      label: 'Timeline',
      value: `${stats.completedItems}/${stats.timelineItems}`,
      subtext: 'items completed',
      icon: Calendar,
      color: 'from-purple-500 to-pink-600',
    },
    {
      label: 'Budget Used',
      value: `${stats.totalBudget > 0 ? Math.round((stats.amountPaid / stats.totalBudget) * 100) : 0}%`,
      subtext: `$${Math.round(stats.totalBudget - stats.amountPaid).toLocaleString()} remaining`,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-600',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-light-text-secondary dark:text-dark-text-secondary">
          Welcome back, {userProfile?.full_name || 'there'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs text-light-text-tertiary dark:text-dark-text-tertiary">
                    {stat.subtext}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 border-brand-primary/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Getting Started</h3>
              <ul className="space-y-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                <li>• Add vendors to track contracts and payments</li>
                <li>• Build your day-of timeline with key events</li>
                <li>• Create client portal links to share updates</li>
                <li>• Monitor your budget across all categories</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">Budget Progress</span>
                <span className="font-semibold">
                  {stats.totalBudget > 0 ? Math.round((stats.amountPaid / stats.totalBudget) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 bg-light-elevated dark:bg-dark-elevated rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-all duration-500"
                  style={{
                    width: `${stats.totalBudget > 0 ? Math.min((stats.amountPaid / stats.totalBudget) * 100, 100) : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">Timeline Progress</span>
                <span className="font-semibold">
                  {stats.timelineItems > 0 ? Math.round((stats.completedItems / stats.timelineItems) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 bg-light-elevated dark:bg-dark-elevated rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500"
                  style={{
                    width: `${stats.timelineItems > 0 ? Math.min((stats.completedItems / stats.timelineItems) * 100, 100) : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">Vendor Confirmations</span>
                <span className="font-semibold">
                  {stats.totalVendors > 0 ? Math.round((stats.confirmedVendors / stats.totalVendors) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 bg-light-elevated dark:bg-dark-elevated rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500"
                  style={{
                    width: `${stats.totalVendors > 0 ? Math.min((stats.confirmedVendors / stats.totalVendors) * 100, 100) : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
