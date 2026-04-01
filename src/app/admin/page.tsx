'use client'
import { useState, useEffect, useCallback } from 'react'
import type { Enquiry } from '@/lib/enquiries'

const PASSWORD = 'devlify2024'

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState(false)
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<Enquiry | null>(null)
  const [filter, setFilter] = useState<'all' | 'new' | 'read'>('all')

  const fetchEnquiries = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/enquiries')
      const data = await res.json()
      setEnquiries(data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (auth) fetchEnquiries()
  }, [auth, fetchEnquiries])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (pw === PASSWORD) {
      setAuth(true)
      setPwError(false)
    } else {
      setPwError(true)
    }
  }

  const handleMarkRead = async (id: string) => {
    await fetch('/api/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, read: true } : e)))
    if (selected?.id === id) setSelected((s) => s ? { ...s, read: true } : null)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this enquiry?')) return
    await fetch(`/api/admin/enquiries?id=${id}`, { method: 'DELETE' })
    setEnquiries((prev) => prev.filter((e) => e.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const handleOpen = async (enq: Enquiry) => {
    setSelected(enq)
    if (!enq.read) await handleMarkRead(enq.id)
  }

  const filtered = enquiries.filter((e) => {
    if (filter === 'new') return !e.read
    if (filter === 'read') return e.read
    return true
  })

  const unreadCount = enquiries.filter((e) => !e.read).length

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ padding: '2rem' }}>
        <div
          className="w-full max-w-sm"
          style={{ padding: '2.5rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '4px' }}
        >
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '0.5rem' }}>
            Admin Access
          </h1>
          <p className="counter-text mb-8" style={{ color: 'var(--text-dim)' }}>Enter password to continue</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Password"
              className="input-field mb-2"
              autoFocus
            />
            {pwError && (
              <p style={{ color: '#f87171', fontSize: '0.8rem', marginBottom: '0.75rem' }}>Incorrect password</p>
            )}
            <button type="submit" className="btn-primary w-full justify-center mt-6">
              Enter →
            </button>
          </form>
          <p className="counter-text mt-4 text-center" style={{ color: 'var(--text-dim)', fontSize: '0.65rem' }}>
            Demo password: devlify2024
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Enquiries', value: enquiries.length },
          { label: 'New / Unread', value: unreadCount, accent: true },
          { label: 'Read', value: enquiries.length - unreadCount },
          { label: 'This month', value: enquiries.filter(e => new Date(e.createdAt).getMonth() === new Date().getMonth()).length },
        ].map((stat) => (
          <div key={stat.label} className="admin-card">
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 700,
                lineHeight: 1,
                color: stat.accent ? 'var(--accent)' : 'var(--text)',
              }}
            >
              {stat.value}
            </div>
            <div className="counter-text mt-1" style={{ color: 'var(--text-dim)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Enquiries list */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Enquiries</h2>
            {unreadCount > 0 && (
              <span className="badge badge-new">{unreadCount} new</span>
            )}
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1 mb-4 border-b" style={{ borderColor: 'var(--border)' }}>
            {(['all', 'new', 'read'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="counter-text px-3 py-2 transition-colors duration-200"
                style={{
                  color: filter === f ? 'var(--accent)' : 'var(--text-dim)',
                  borderBottom: filter === f ? '1px solid var(--accent)' : '1px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                {f === 'new' && unreadCount > 0 && ` (${unreadCount})`}
              </button>
            ))}
            <button
              onClick={fetchEnquiries}
              className="counter-text ml-auto px-3 py-2 hover:text-text transition-colors"
              style={{ color: 'var(--text-dim)' }}
            >
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <div className="counter-text text-center py-10" style={{ color: 'var(--text-dim)' }}>Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="counter-text text-center py-10" style={{ color: 'var(--text-dim)' }}>No enquiries yet</div>
          ) : (
            <div className="space-y-2">
              {filtered.map((enq) => (
                <button
                  key={enq.id}
                  onClick={() => handleOpen(enq)}
                  className="w-full text-left p-4 border transition-all duration-200"
                  style={{
                    background: selected?.id === enq.id ? 'rgba(200,255,0,0.05)' : 'var(--surface)',
                    borderColor: selected?.id === enq.id ? 'rgba(200,255,0,0.3)' : 'var(--border)',
                    borderRadius: '4px',
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontWeight: enq.read ? 400 : 600, fontSize: '0.9rem' }}>{enq.name}</span>
                    <span className={`badge ${enq.read ? 'badge-read' : 'badge-new'}`}>
                      {enq.read ? 'Read' : 'New'}
                    </span>
                  </div>
                  <div className="counter-text mb-1" style={{ color: 'var(--text-dim)' }}>{enq.service || 'No service'}</div>
                  <div className="counter-text" style={{ color: 'var(--text-dim)', fontSize: '0.65rem' }}>
                    {new Date(enq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Enquiry detail */}
        <div className="md:col-span-3">
          {selected ? (
            <div className="admin-card">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '0.3rem' }}>
                    {selected.name}
                  </h2>
                  <a href={`mailto:${selected.email}`} style={{ color: 'var(--accent)', fontSize: '0.875rem' }}>
                    {selected.email}
                  </a>
                </div>
                <div className="flex gap-2">
                  {!selected.read && (
                    <button
                      onClick={() => handleMarkRead(selected.id)}
                      className="counter-text px-3 py-1.5 border hover:border-accent hover:text-text transition-colors"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-dim)', borderRadius: '2px', fontSize: '0.7rem' }}
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(selected.id)}
                    className="counter-text px-3 py-1.5 border hover:border-red-500 hover:text-red-400 transition-colors"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-dim)', borderRadius: '2px', fontSize: '0.7rem' }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Company', value: selected.company || '—' },
                  { label: 'Service', value: selected.service || '—' },
                  { label: 'Budget', value: selected.budget || '—' },
                  { label: 'Received', value: new Date(selected.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="counter-text mb-1" style={{ color: 'var(--text-dim)' }}>{item.label}</div>
                    <div style={{ fontSize: '0.9rem' }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                <div className="counter-text mb-3" style={{ color: 'var(--text-dim)' }}>Message</div>
                <p style={{ lineHeight: 1.75, fontSize: '0.95rem', whiteSpace: 'pre-wrap' }}>{selected.message}</p>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: Your enquiry to Devlify`}
                  className="btn-primary"
                  style={{ fontSize: '0.8rem', padding: '0.6rem 1.25rem' }}
                >
                  Reply via email →
                </a>
              </div>
            </div>
          ) : (
            <div
              className="admin-card flex flex-col items-center justify-center text-center"
              style={{ minHeight: '300px' }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center mb-4"
                style={{ background: 'rgba(200,255,0,0.08)', borderRadius: '50%', fontSize: '1.2rem' }}
              >
                ✉
              </div>
              <p className="counter-text" style={{ color: 'var(--text-dim)' }}>
                Select an enquiry to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
