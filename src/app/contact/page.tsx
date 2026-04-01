'use client'
import { useState } from 'react'

const services = ['Web Development', 'Mobile App', 'AI / Automation', 'DevOps / Cloud', 'Full Product', 'Something else']
const budgets = ['< €500', '€500 – €2K', '€2K – €5K', '€5K – €15K', '€15K+', "Let's discuss"]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', service: '', budget: '', amount: '', message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setForm({ name: '', email: '', company: '', service: '', budget: '', amount: '', message: '' })
    } catch {
      setStatus('error')
      setError('Something went wrong. Please try again.')
    }
  }

  const labelStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.65rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: '#aaa',
    display: 'block',
    marginBottom: '0.75rem',
  }

  return (
    <div>
      {/* ── HEADER (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '10rem 0 6rem' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <span className="tag" style={{ display: 'block', width: 'fit-content', marginBottom: '1.5rem' }}>Contact</span>
          <h1 className="display-xl" style={{ color: '#fff', maxWidth: '600px' }}>
            Let's build
            <br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>something great</em>
          </h1>
        </div>
      </section>

      {/* ── FORM SECTION (LIGHT) ── */}
      <div className="theme-light" data-nav-theme="light" style={{ background: '#f4f4f0', color: '#080808' }}>
        <section style={{ padding: '7rem 0 6rem' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

              {/* Left — info */}
              <div>
                <p style={{ color: '#707068', lineHeight: 1.85, maxWidth: '420px', fontSize: '1rem', marginBottom: '3rem' }}>
                  Open for freelance projects and startup collaborations. Fill out the form and we'll get back to you with a tailored proposal within 24 hours.
                </p>

                <div className="space-y-5">
                  {[
                    { label: 'Email', value: 'info@devlify.co', href: 'mailto:info@devlify.co' },
                    { label: 'Phone', value: '+33 6 15 43 75 10', href: 'tel:+33615437510' },
                    { label: 'Availability', value: 'Open for new projects', href: null },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-6 items-baseline" style={{ borderBottom: '1px solid #ddddd6', paddingBottom: '1.25rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#aaa', minWidth: '80px', flexShrink: 0 }}>
                        {item.label}
                      </span>
                      {item.href ? (
                        <a href={item.href} style={{ color: '#080808', fontSize: '0.95rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#080808'}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ color: '#080808', fontSize: '0.95rem', fontWeight: 500 }}>{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.75rem' }}>
                    Response time
                  </p>
                  <p style={{ color: '#080808', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    We reply within <strong>24 hours</strong>.<br />
                    Based in Europe · Available worldwide.
                  </p>
                </div>

                {/* Trust indicators */}
                <div className="mt-12" style={{ padding: '1.5rem', border: '1px solid #ddddd6', borderRadius: '3px', background: '#fff' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#aaa', marginBottom: '1rem' }}>
                    What happens next
                  </p>
                  {[
                    '01 — We review your project details',
                    '02 — A tailored proposal within 24h',
                    '03 — Kick-off call to align on scope',
                    '04 — Sprint begins within 48 hours',
                  ].map((step) => (
                    <p key={step} style={{ fontSize: '0.8rem', color: '#707068', lineHeight: 1.6, marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                      {step}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right — form */}
              <div>
                {status === 'success' ? (
                  <div
                    className="flex flex-col items-center justify-center text-center"
                    style={{ padding: '5rem 2rem', border: '1px solid #ddddd6', borderRadius: '3px', background: '#fff' }}
                  >
                    <div
                      className="w-16 h-16 flex items-center justify-center mb-6 text-2xl"
                      style={{ background: 'rgba(200,255,0,0.1)', borderRadius: '50%', border: '1px solid rgba(200,255,0,0.3)' }}
                    >
                      ✓
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '0.75rem', color: '#080808', fontWeight: 400 }}>
                      Message received!
                    </h2>
                    <p style={{ color: '#707068', lineHeight: 1.75, marginBottom: '2rem' }}>
                      We'll review your project details and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-outline"
                      style={{ borderColor: '#ccc', color: '#080808' }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label style={labelStyle}>Name *</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="input-field"
                          style={{ borderColor: '#ddddd6', color: '#080808' }}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Email *</label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="you@company.com"
                          className="input-field"
                          style={{ borderColor: '#ddddd6', color: '#080808' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Company / Startup</label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company name (optional)"
                        className="input-field"
                        style={{ borderColor: '#ddddd6', color: '#080808' }}
                      />
                    </div>

                    <div>
                      <label style={{ ...labelStyle, marginBottom: '1rem' }}>Service needed *</label>
                      <div className="flex flex-wrap gap-2">
                        {services.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setForm({ ...form, service: s })}
                            className="tag transition-all duration-200"
                            style={{
                              borderColor: form.service === s ? 'var(--accent)' : '#ddddd6',
                              color: form.service === s ? '#080808' : '#888',
                              background: form.service === s ? 'rgba(200,255,0,0.1)' : 'transparent',
                            }}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label style={{ ...labelStyle, marginBottom: '1rem' }}>Budget range</label>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setForm({ ...form, budget: b })}
                            className="tag transition-all duration-200"
                            style={{
                              borderColor: form.budget === b ? 'var(--accent)' : '#ddddd6',
                              color: form.budget === b ? '#080808' : '#888',
                              background: form.budget === b ? 'rgba(200,255,0,0.1)' : 'transparent',
                            }}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget amount input */}
                    <div>
                      <label style={labelStyle}>Specific budget amount (€)</label>
                      <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: '0.5rem', borderBottom: '1px solid #ddddd6', transition: 'border-color 0.3s' }}
                        onFocusCapture={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'}
                        onBlurCapture={e => (e.currentTarget as HTMLElement).style.borderColor = '#ddddd6'}
                      >
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#080808', fontWeight: 300, paddingBottom: '0.85rem', flexShrink: 0 }}>€</span>
                        <input
                          name="amount"
                          type="number"
                          min="0"
                          value={form.amount}
                          onChange={handleChange}
                          placeholder="Enter your exact budget"
                          style={{
                            width: '100%',
                            background: 'transparent',
                            border: 'none',
                            padding: '0.85rem 0',
                            color: '#080808',
                            fontFamily: 'var(--font-body)',
                            fontSize: '1rem',
                            outline: 'none',
                          }}
                        />
                      </div>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.06em', color: '#aaa', marginTop: '0.5rem' }}>
                        Optional — helps us tailor the proposal
                      </p>
                    </div>

                    <div>
                      <label style={labelStyle}>Tell us about your project *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Describe your idea, what you need, timeline, and any other details..."
                        className="input-field"
                        style={{ resize: 'vertical', borderColor: '#ddddd6', color: '#080808' }}
                      />
                    </div>

                    {error && (
                      <p style={{ color: '#dc2626', fontSize: '0.875rem' }}>{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center"
                      style={{ opacity: status === 'loading' ? 0.7 : 1, padding: '1rem', fontSize: '0.9rem' }}
                    >
                      {status === 'loading' ? 'Sending...' : 'Send message →'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
