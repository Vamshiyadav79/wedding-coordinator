import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Card from '../ui/Card'
import { Link2, Copy, CircleCheck as CheckCircle2, Eye, Trash2, Plus, ExternalLink } from 'lucide-react'

export default function ClientPortalManager({ eventId }) {
  const { session } = useAuth()
  const [portals, setPortals] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [copiedId, setCopiedId] = useState(null)

  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
  })

  useEffect(() => {
    if (eventId) {
      loadPortals()
    }
  }, [eventId])

  const loadPortals = async () => {
    const { data, error } = await supabase
      .from('client_portal_links')
      .select('*')
      .eq('event_id', eventId)
      .order('created_at', { ascending: false })

    if (data) {
      setPortals(data)
    }
    setLoading(false)
  }

  const createPortal = async (e) => {
    e.preventDefault()

    const { data, error } = await supabase
      .from('client_portal_links')
      .insert({
        event_id: eventId,
        client_name: formData.clientName,
        client_email: formData.clientEmail,
      })
      .select()
      .single()

    if (data) {
      setPortals([data, ...portals])
      setFormData({ clientName: '', clientEmail: '' })
      setShowCreate(false)
    }

    if (error) {
      alert('Error creating portal link: ' + error.message)
    }
  }

  const deletePortal = async (id) => {
    if (!confirm('Delete this portal link? The client will no longer be able to access it.')) {
      return
    }

    await supabase.from('client_portal_links').delete().eq('id', id)
    setPortals(portals.filter(p => p.id !== id))
  }

  const toggleActive = async (id, currentStatus) => {
    const { data } = await supabase
      .from('client_portal_links')
      .update({ is_active: !currentStatus })
      .eq('id', id)
      .select()
      .single()

    if (data) {
      setPortals(portals.map(p => p.id === id ? data : p))
    }
  }

  const copyLink = (token) => {
    const url = `${window.location.origin}/portal/${token}`
    navigator.clipboard.writeText(url)
    setCopiedId(token)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getPortalUrl = (token) => {
    return `${window.location.origin}/portal/${token}`
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Client Portal Links</h2>
          <p className="text-light-text-secondary dark:text-dark-text-secondary">
            Create secure links for clients to view event details without logging in
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="w-5 h-5" />
          Create Portal Link
        </Button>
      </div>

      {showCreate && (
        <Card>
          <h3 className="text-xl font-semibold mb-4">Create New Portal Link</h3>
          <form onSubmit={createPortal} className="space-y-4">
            <Input
              label="Client Name"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              placeholder="John & Jane Doe"
              required
            />
            <Input
              label="Client Email"
              type="email"
              value={formData.clientEmail}
              onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
              placeholder="client@example.com"
              required
            />
            <div className="flex gap-3">
              <Button type="submit">Create Link</Button>
              <Button variant="ghost" onClick={() => setShowCreate(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {portals.length === 0 ? (
        <Card className="text-center py-12">
          <Link2 className="w-12 h-12 mx-auto mb-4 text-light-text-tertiary dark:text-dark-text-tertiary" />
          <h3 className="text-xl font-semibold mb-2">No Portal Links Yet</h3>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
            Create a portal link to share event details with your clients
          </p>
          <Button onClick={() => setShowCreate(true)}>
            <Plus className="w-5 h-5" />
            Create First Link
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {portals.map((portal) => (
            <Card key={portal.id} className="hover:shadow-premium transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{portal.client_name}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        portal.is_active
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {portal.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                    {portal.client_email}
                  </p>

                  <div className="flex items-center gap-2 p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                    <code className="flex-1 text-sm text-light-text-tertiary dark:text-dark-text-tertiary truncate">
                      {getPortalUrl(portal.token)}
                    </code>
                    <button
                      onClick={() => copyLink(portal.token)}
                      className="p-2 hover:bg-light-border dark:hover:bg-dark-border rounded-lg transition-colors"
                      title="Copy link"
                    >
                      {copiedId === portal.token ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-sm text-light-text-tertiary dark:text-dark-text-tertiary">
                    <span>
                      Created {new Date(portal.created_at).toLocaleDateString()}
                    </span>
                    {portal.last_accessed_at && (
                      <span>
                        Last viewed {new Date(portal.last_accessed_at).toLocaleDateString()}
                      </span>
                    )}
                    <span>
                      Expires {new Date(portal.expires_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(getPortalUrl(portal.token), '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleActive(portal.id, portal.is_active)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deletePortal(portal.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Card className="bg-brand-primary/5 border-brand-primary/20">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
            <Link2 className="w-6 h-6 text-brand-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">How Portal Links Work</h3>
            <ul className="text-sm text-light-text-secondary dark:text-dark-text-secondary space-y-1">
              <li>• Clients can view event details without creating an account</li>
              <li>• Links are secure and can be disabled anytime</li>
              <li>• Clients see budgets, vendors, and timeline in real-time</li>
              <li>• Perfect for keeping clients informed throughout planning</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}
