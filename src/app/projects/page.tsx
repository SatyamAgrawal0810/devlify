'use client'
import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/projects'

export default function ProjectsPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.06 }
    )
    document.querySelectorAll('.scroll-reveal, .reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      {/* HEADER (DARK) */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '10rem 0 7rem' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <span className="tag reveal" style={{ display: 'block', width: 'fit-content', marginBottom: '1.5rem' }}>Our Work</span>
          <h1 className="display-xl reveal" style={{ maxWidth: '700px', color: '#fff', transitionDelay: '0.08s' }}>
            Projects we&apos;re{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>proud of</em>
          </h1>
          <p className="reveal" style={{ color: '#555', maxWidth: '480px', lineHeight: 1.8, fontSize: '1rem', marginTop: '2rem', transitionDelay: '0.16s' }}>
            From AI-powered platforms to mobile apps and SaaS tools — here&apos;s a selection of products we&apos;ve designed, built, and shipped.
          </p>
        </div>
      </section>

      {/* PROJECTS (LIGHT) */}
      <div className="theme-light" data-nav-theme="light" style={{ background: '#f4f4f0', color: '#080808' }}>
        <section style={{ padding: '4rem 0 8rem' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="space-y-4">
              {projects.map((project, i) => (
                <div
                  key={project.id}
                  id={project.slug}
                  className="reveal group"
                  style={{
                    border: '1px solid #ddddd6',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    background: '#ffffff',
                    transitionDelay: `${i * 0.05}s`,
                    transition: 'border-color 0.3s ease, opacity 0.8s ease, transform 0.8s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,255,0,0.5)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = '#ddddd6'}
                >
                  {/* Mobile: stacked layout */}
                  <div className="block md:hidden">
                    <a
                      href={project.link ?? '#'}
                      target={project.link ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        position: 'relative',
                        width: '100%',
                        height: '240px',
                        overflow: 'hidden',
                        cursor: project.link ? 'pointer' : 'default',
                      }}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        className="transition-transform duration-700 group-hover:scale-105"
                        sizes="100vw"
                      />
                      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${project.color}22 0%, transparent 60%)` }} />
                    </a>
                    <div style={{ padding: '2rem' }}>
                      <div className="flex gap-2 flex-wrap mb-4">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tag" style={{ borderColor: '#ddddd6', color: '#888' }}>{tag}</span>
                        ))}
                      </div>
                      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.025em', marginBottom: '0.5rem', color: '#080808' }}>
                        {project.title}
                      </h2>
                      <p style={{ color: project.color, fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                        {project.tagline}
                      </p>
                      <p style={{ color: '#707068', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                        {project.description}
                      </p>
                      <Link href="/contact" className="btn-outline" style={{ borderColor: '#ccc', color: '#080808', fontSize: '0.8rem', padding: '0.65rem 1.4rem' }}>
                        Build something similar →
                      </Link>
                    </div>
                  </div>

                  {/* Desktop: alternating side-by-side layout */}
                  <div className="hidden md:flex" style={{ height: '460px' }}>
                    <a
                      href={project.link ?? '#'}
                      target={project.link ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      style={{
                        position: 'relative',
                        width: '50%',
                        flexShrink: 0,
                        overflow: 'hidden',
                        order: i % 2 === 0 ? 0 : 1,
                        display: 'block',
                        cursor: project.link ? 'pointer' : 'default',
                      }}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        className="transition-transform duration-700 group-hover:scale-105"
                        sizes="50vw"
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: `linear-gradient(135deg, ${project.color}18 0%, transparent 55%)`,
                          mixBlendMode: 'multiply',
                        }}
                      />
                      {project.featured && (
                        <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem' }}>
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.6rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: project.color,
                            background: 'rgba(0,0,0,0.55)',
                            backdropFilter: 'blur(8px)',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '100px',
                            border: `1px solid ${project.color}44`,
                          }}>
                            Featured
                          </span>
                        </div>
                      )}
                    </a>

                    <div
                      style={{
                        width: '50%',
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '3rem 3.5rem',
                        order: i % 2 === 0 ? 1 : 0,
                        borderLeft: i % 2 === 0 ? '1px solid #f0f0ea' : 'none',
                        borderRight: i % 2 !== 0 ? '1px solid #f0f0ea' : 'none',
                      }}
                    >
                      <div>
                        <div className="flex gap-2 flex-wrap mb-5">
                          {project.tags.map((tag) => (
                            <span key={tag} className="tag" style={{ borderColor: '#e5e5de', color: '#999', fontSize: '0.65rem' }}>{tag}</span>
                          ))}
                        </div>
                        <h2
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem, 2.5vw, 2.8rem)',
                            fontWeight: 300,
                            lineHeight: 1.0,
                            letterSpacing: '-0.025em',
                            marginBottom: '0.6rem',
                            color: '#080808',
                          }}
                        >
                          {project.title}
                        </h2>
                        <p
                          style={{
                            color: project.color,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            marginBottom: '1.5rem',
                          }}
                        >
                          {project.tagline}
                        </p>
                        <p style={{ color: '#707068', lineHeight: 1.85, fontSize: '0.925rem', maxWidth: '380px' }}>
                          {project.description}
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Link
                          href="/contact"
                          className="btn-outline"
                          style={{ borderColor: '#ccc', color: '#080808', fontSize: '0.8rem', padding: '0.7rem 1.5rem' }}
                        >
                          Build something similar →
                        </Link>
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          color: '#ccc',
                          letterSpacing: '0.06em',
                        }}>
                          {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CTA (DARK) */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '9rem 0', textAlign: 'center', borderTop: '1px solid #1c1c1c' }}
      >
        <div className="max-w-xl mx-auto px-6 reveal">
          <h2 className="display-md mb-5" style={{ color: '#fff' }}>Your project could be next.</h2>
          <p style={{ color: '#555', marginBottom: '2.5rem', lineHeight: 1.8, fontSize: '0.975rem' }}>
            We&apos;re open for collaborations. Let&apos;s discuss your idea.
          </p>
          <Link href="/contact" className="btn-primary" style={{ padding: '1rem 2.5rem' }}>
            Start a project →
          </Link>
        </div>
      </section>
    </div>
  )
}