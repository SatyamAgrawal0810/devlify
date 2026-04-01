'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'Work', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLight, setIsLight] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('[data-nav-theme]')
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-nav-theme')
            setIsLight(theme === 'light')
          }
        })
      },
      { threshold: 0, rootMargin: '-60px 0px -85% 0px' }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const textColor = isLight ? '#080808' : '#ffffff'
  const dimColor = isLight ? '#707068' : '#555555'
  const borderColor = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)'
  const bgColor = scrolled
    ? isLight ? 'rgba(244,244,240,0.92)' : 'rgba(0,0,0,0.92)'
    : 'transparent'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '0.9rem 1.25rem' : '1.2rem 1.25rem',
          background: bgColor,
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? `1px solid ${borderColor}` : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0" style={{ color: textColor }}>
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center font-bold text-sm"
              style={{ background: 'var(--accent)', color: '#000', fontFamily: 'var(--font-display)' }}
            >
              D
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.02em', color: textColor, transition: 'color 0.4s ease' }}>
              Devlify
            </span>
          </Link>

          {/* Desktop links — JS se hide */}
          {!isMobile && (
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="counter-text relative group"
                    style={{ color: dimColor, transition: 'color 0.3s ease', fontSize: '0.72rem' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = textColor}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = dimColor}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* Desktop CTA — JS se hide */}
          {!isMobile && (
            <Link
              href="/contact"
              className="btn-primary shrink-0"
              style={{ padding: '0.6rem 1.4rem', fontSize: '0.8rem' }}
            >
              Start a project
            </Link>
          )}

          {/* Mobile hamburger — JS se hide */}
          {isMobile && (
            <button
              className="flex flex-col gap-1.5 p-2 shrink-0"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block w-5 h-px"
                  style={{
                    background: textColor,
                    opacity: i === 1 && menuOpen ? 0 : 1,
                    transform: menuOpen
                      ? i === 0 ? 'rotate(45deg) translate(3px, 3px)'
                        : i === 2 ? 'rotate(-45deg) translate(3px, -3px)'
                        : 'none'
                      : 'none',
                    transition: 'background 0.4s ease, transform 0.3s ease, opacity 0.3s ease',
                  }}
                />
              ))}
            </button>
          )}

        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className="fixed inset-0 z-40 transition-all duration-500"
        style={{
          background: '#000000',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="display-lg"
              style={{
                color: '#ffffff',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(25px)',
                transition: `all 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.07}s`,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-2"
          >
            Start a project
          </Link>
        </div>
      </div>
    </>
  )
}