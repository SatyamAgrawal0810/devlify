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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Detect which section is under the navbar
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
      {
        threshold: 0,
        rootMargin: '-60px 0px -85% 0px',
      }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const textColor = isLight ? '#080808' : '#ffffff'
  const dimColor = isLight ? '#707068' : '#555555'
  const borderColor = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)'
  const bgColor = scrolled
    ? isLight
      ? 'rgba(244,244,240,0.92)'
      : 'rgba(0,0,0,0.92)'
    : 'transparent'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '0.9rem 2rem' : '1.6rem 2rem',
          background: bgColor,
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? `1px solid ${borderColor}` : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" style={{ color: textColor }}>
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center font-bold text-sm transition-colors duration-300"
              style={{ background: 'var(--accent)', color: '#000', fontFamily: 'var(--font-display)' }}
            >
              D
            </div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.05rem',
                letterSpacing: '-0.02em',
                color: textColor,
                transition: 'color 0.4s ease',
              }}
            >
              Devlify
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="counter-text relative group"
                  style={{
                    color: dimColor,
                    transition: 'color 0.3s ease',
                    fontSize: '0.72rem',
                  }}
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

          {/* CTA button */}
          <Link
            href="/contact"
            className="hidden md:flex btn-primary"
            style={{ padding: '0.6rem 1.4rem', fontSize: '0.8rem' }}
          >
            Start a project
          </Link>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{
                  background: textColor,
                  opacity: i === 1 && menuOpen ? 0 : 1,
                  transform: menuOpen
                    ? i === 0 ? 'rotate(45deg) translate(3px, 3px)'
                      : i === 2 ? 'rotate(-45deg) translate(3px, -3px)'
                      : 'none'
                    : 'none',
                  transition: 'color 0.4s ease, transform 0.3s ease, opacity 0.3s ease',
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: '#000000' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="display-lg transition-all"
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
