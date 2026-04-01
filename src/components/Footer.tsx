import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      data-nav-theme="dark"
      style={{ background: '#000000', borderTop: '1px solid #1c1c1c' }}
    >
      {/* CTA block */}
      <div style={{ borderBottom: '1px solid #1c1c1c', padding: '6rem 2rem' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555', marginBottom: '1.5rem' }}>
              Ready to build?
            </p>
            <h2 className="display-lg" style={{ color: '#fff', maxWidth: '600px' }}>
              Let's create something{' '}
              <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>remarkable</em>{' '}
              together.
            </h2>
            <p style={{ color: '#444', fontSize: '0.95rem', lineHeight: 1.75, marginTop: '1.5rem', maxWidth: '440px' }}>
              We move fast, build clean, and ship real products. Tell us what you're working on.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0" style={{ padding: '1.1rem 2.5rem' }}>
            Start a project →
          </Link>
        </div>
      </div>

      {/* Contact details row */}
      <div style={{ borderBottom: '1px solid #1c1c1c', padding: '2rem' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
          <a
            href="mailto:info@devlify.co"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: '#555',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#555'}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, display: 'inline-block' }} />
            info@devlify.co
          </a>
          <a
            href="tel:+33615437510"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: '#555',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#555'}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, display: 'inline-block' }} />
            +33 6 15 43 75 10
          </a>
          <span style={{ color: '#333', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginLeft: 'auto' }}>
            Based in Europe · Available worldwide
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: '1.75rem 2rem' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-6 h-6 rounded-sm flex items-center justify-center font-bold text-xs"
              style={{ background: 'var(--accent)', color: '#000', fontFamily: 'var(--font-display)' }}
            >
              D
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
              Devlify
            </span>
          </div>

          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#333' }}>
            © {year} Devlify. All rights reserved.
          </p>

          <div className="flex items-center gap-7">
            {[
              { label: 'Work', href: '/projects' },
              { label: 'Services', href: '/services' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#444',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#444'}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
