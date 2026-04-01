import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin — Devlify',
  robots: { index: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        paddingTop: '0',
      }}
    >
      {/* Admin top bar */}
      <div
        className="border-b sticky top-0 z-50"
        style={{
          borderColor: 'var(--border)',
          background: 'rgba(10,10,10,0.95)',
          backdropFilter: 'blur(10px)',
          padding: '1rem 2rem',
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center text-black font-bold text-sm"
              style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)' }}
            >
              D
            </div>
            <span
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            >
              Devlify
            </span>
            <span
              className="counter-text ml-2 px-2 py-0.5"
              style={{
                color: 'var(--accent)',
                background: 'rgba(200,255,0,0.1)',
                borderRadius: '2px',
                border: '1px solid rgba(200,255,0,0.2)',
              }}
            >
              Admin
            </span>
          </div>
          <a
            href="/"
            className="counter-text hover:text-text transition-colors"
            style={{ color: 'var(--text-dim)' }}
          >
            ← Back to site
          </a>
        </div>
      </div>

      {children}
    </div>
  )
}
