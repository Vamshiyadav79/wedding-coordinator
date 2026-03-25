import { useState, useEffect } from 'react'
import { supabase } from './supabase'

// ─── GET OR CREATE EVENT ──────────────────────────────────
export function useEvent(userId) {
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) return
    async function load() {
      let { data } = await supabase
        .from('events')
        .select('*')
        .eq('user_id', userId)
        .limit(1)
        .single()

      if (!data) {
        const { data: newEvent } = await supabase
          .from('events')
          .insert({ user_id: userId, event_name: 'My Event' })
          .select()
          .single()
        data = newEvent
      }
      setEvent(data)
      setLoading(false)
    }
    load()
  }, [userId])

  const updateEvent = async (updates) => {
    if (!event) return
    const { data } = await supabase
      .from('events')
      .update(updates)
      .eq('id', event.id)
      .select()
      .single()
    if (data) setEvent(data)
  }

  return { event, loading, updateEvent }
}

// ─── VENDORS ──────────────────────────────────────────────
export function useVendors(eventId) {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!eventId) return
    async function load() {
      const { data } = await supabase
        .from('vendors')
        .select('*')
        .eq('event_id', eventId)
        .order('created_at')
      setVendors(data || [])
      setLoading(false)
    }
    load()
  }, [eventId])

  const addVendor = async (vendor) => {
    const { data } = await supabase
      .from('vendors')
      .insert({ ...vendor, event_id: eventId })
      .select()
      .single()
    if (data) setVendors(prev => [...prev, data])
    return data
  }

  const updateVendor = async (id, updates) => {
    const { data } = await supabase
      .from('vendors')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (data) setVendors(prev => prev.map(v => v.id === id ? data : v))
  }

  const deleteVendor = async (id) => {
    await supabase.from('vendors').delete().eq('id', id)
    setVendors(prev => prev.filter(v => v.id !== id))
  }

  return { vendors, loading, addVendor, updateVendor, deleteVendor }
}

// ─── TIMELINE EVENTS ──────────────────────────────────────
export function useTimeline(eventId) {
  const [timeline, setTimeline] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!eventId) return
    async function load() {
      const { data } = await supabase
        .from('timeline_events')
        .select('*')
        .eq('event_id', eventId)
        .order('time')
      setTimeline(data || [])
      setLoading(false)
    }
    load()
  }, [eventId])

  const addEvent = async (event) => {
    const { data } = await supabase
      .from('timeline_events')
      .insert({ ...event, event_id: eventId })
      .select()
      .single()
    if (data) setTimeline(prev => [...prev, data].sort((a, b) => a.time.localeCompare(b.time)))
    return data
  }

  const updateEvent = async (id, updates) => {
    const { data } = await supabase
      .from('timeline_events')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (data) setTimeline(prev => prev.map(e => e.id === id ? data : e).sort((a, b) => a.time.localeCompare(b.time)))
  }

  const deleteEvent = async (id) => {
    await supabase.from('timeline_events').delete().eq('id', id)
    setTimeline(prev => prev.filter(e => e.id !== id))
  }

  return { timeline, loading, addEvent, updateEvent, deleteEvent }
}

// ─── MESSAGES ─────────────────────────────────────────────
export function useMessages(eventId, vendorId) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!eventId || !vendorId) return
    async function load() {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .eq('event_id', eventId)
        .eq('vendor_id', vendorId)
        .order('created_at')
      setMessages(data || [])
      setLoading(false)
    }
    load()
  }, [eventId, vendorId])

  const sendMessage = async (text, sender = 'planner') => {
    const { data } = await supabase
      .from('messages')
      .insert({ event_id: eventId, vendor_id: vendorId, text, sender })
      .select()
      .single()
    if (data) setMessages(prev => [...prev, data])
    return data
  }

  return { messages, loading, sendMessage }
}
