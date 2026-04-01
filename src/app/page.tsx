'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { projects } from '@/lib/projects'

const services = [
  { number: '01', title: 'Web Development', desc: 'Custom SaaS platforms, high-performance web apps, microservices, and REST APIs built with Node.js, Next.js, Docker & AWS.' },
  { number: '02', title: 'Mobile Apps', desc: 'Cross-platform Flutter apps with native-like performance, real-time features, and seamless API integrations.' },
  { number: '03', title: 'AI & Agents', desc: 'Custom AI agents, LLM fine-tuning, vector databases, chatbots, and autonomous automation systems powered by OpenAI & Pinecone.' },
  { number: '04', title: 'DevOps & Cloud', desc: 'Docker containerization, CI/CD pipelines, AWS deployment, and scalable backend architecture that grows with you.' },
]

const stats = [
  { value: '50+', label: 'Projects delivered' },
  { value: '7', label: 'Day sprint model' },
  { value: '100%', label: 'End-to-end ownership' },
  { value: '3+', label: 'Years experience' },
]

const marqueeItems = ['Web Development', 'Mobile Apps', 'AI Systems', 'SaaS Platforms', 'Automation', 'DevOps', 'Chatbots', 'API Design']

export default function HomePage() {
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.scroll-reveal, .reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4)

  return (
    <div>

      {/* ── HERO (DARK) ── */}
      <section
        data-nav-theme="dark"
        className="relative min-h-screen flex flex-col justify-end"
        style={{ background: '#000000', paddingBottom: '0', paddingTop: '8rem' }}
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '72px 72px',
          }}
        />
        {/* Accent radial */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '10%',
            left: '-5%',
            width: '700px',
            height: '700px',
            background: 'radial-gradient(circle, rgba(200,255,0,0.05) 0%, transparent 65%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pb-32">
          {/* Status pill */}
          <div
            className="flex items-center gap-3 mb-10"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(12px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
            <span className="counter-text" style={{ color: '#666' }}>
              Available for new projects
            </span>
          </div>

          {/* Headline */}
          <h1
            className="display-xl mb-10"
            style={{
              maxWidth: '1000px',
              color: '#ffffff',
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(50px)',
              transition: 'all 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            We don't just build.
            <br />
            We{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>ship</em>{' '}
            things that
            <br />
            move the needle.
          </h1>

          <div
            className="flex flex-col sm:flex-row gap-6 items-start"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(25px)',
              transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
            }}
          >
            <p
              style={{
                maxWidth: '420px',
                color: '#666',
                fontSize: '1rem',
                lineHeight: 1.75,
                fontWeight: 400,
              }}
            >
              Full Stack & AI solutions for startups, founders, and businesses.
              From idea to deployment — everything handled end-to-end in just 7 days.
            </p>
            <div className="flex gap-3 shrink-0 pt-1">
              <Link href="/contact" className="btn-primary">
                Start a project →
              </Link>
              <Link href="/projects" className="btn-outline" style={{ borderColor: '#1c1c1c', color: '#fff' }}>
                View work
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          style={{
            borderTop: '1px solid #1c1c1c',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(12px)',
            opacity: heroVisible ? 1 : 0,
            transition: 'opacity 1s ease 0.6s',
          }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4" style={{ borderColor: '#1c1c1c' }}>
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="py-6 px-6"
                  style={{ borderRight: i < 3 ? '1px solid #1c1c1c' : 'none' }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1 }}>
                    {stat.value}
                  </div>
                  <div className="counter-text mt-1.5" style={{ color: '#555' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div style={{ background: '#000', borderTop: '1px solid #1c1c1c', borderBottom: '1px solid #1c1c1c', overflow: 'hidden', padding: '1.1rem 0' }}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-8 px-8"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 300,
                color: i % 2 === 0 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.3)',
                letterSpacing: '0.02em',
              }}
            >
              {item}
              <span style={{ color: 'var(--accent)', fontSize: '0.4rem' }}>●</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── SERVICES (LIGHT) ── */}
      <div className="theme-light" data-nav-theme="light" style={{ background: '#f4f4f0', color: '#080808' }}>
        <section style={{ padding: '8rem 0 6rem' }}>
          <div className="max-w-7xl mx-auto px-6">

            <div className="flex items-end justify-between mb-20 reveal">
              <div>
                <span className="tag" style={{ borderColor: '#ccc', color: '#888' }}>Services</span>
                <h2 className="display-lg mt-5" style={{ color: '#080808', maxWidth: '600px' }}>
                  Everything you need<br />to build and{' '}
                  <em style={{ color: '#080808', fontStyle: 'italic' }}>ship</em>
                </h2>
              </div>
              <Link
                href="/services"
                className="btn-outline hidden md:flex"
                style={{ borderColor: '#ccc', color: '#080808' }}
              >
                All services →
              </Link>
            </div>

            <div style={{ borderTop: '1px solid #ddddd6' }}>
              {services.map((s, i) => (
                <div
                  key={s.number}
                  className="reveal group service-row-grid"
                  style={{
                    borderBottom: '1px solid #ddddd6',
                    transitionDelay: `${i * 0.08}s`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#aaa',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {s.number}
                  </span>
                  <h3
                    className="display-md group-hover:text-accent transition-colors duration-300"
                    style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#080808', lineHeight: 1.1 }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ color: '#707068', lineHeight: 1.7, fontSize: '0.95rem', maxWidth: '400px' }}>
                    {s.desc}
                  </p>
                  <Link
                    href="/contact"
                    className="service-row-cta btn-outline opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ borderColor: '#ccc', color: '#080808', fontSize: '0.8rem', padding: '0.6rem 1.4rem', whiteSpace: 'nowrap' }}
                  >
                    Get a quote →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── FEATURED PROJECTS (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '8rem 0' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14 reveal">
            <div>
              <span className="tag">Work</span>
              <h2 className="display-lg mt-5" style={{ color: '#fff' }}>
                Selected<br />projects
              </h2>
            </div>
            <Link href="/projects" className="btn-outline hidden md:flex">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredProjects.map((project, i) => (
              <Link
                key={project.id}
                href={`/projects#${project.slug}`}
                className="project-card reveal group"
                style={{
                  borderRadius: '3px',
                  transitionDelay: `${i * 0.1}s`,
                  aspectRatio: i === 0 ? '16/9' : '4/3',
                }}
              >
                <div className="relative w-full h-full" style={{ minHeight: '260px' }}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="overlay" />
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="tag"
                          style={{
                            background: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(8px)',
                            borderColor: 'rgba(255,255,255,0.1)',
                            color: 'rgba(255,255,255,0.55)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0">
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, color: '#fff', marginBottom: '0.3rem' }}>
                        {project.title}
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem' }}>{project.tagline}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPRINT MODEL (LIGHT) ── */}
      <div className="theme-light" data-nav-theme="light" style={{ background: '#ffffff', color: '#080808' }}>
        <section style={{ padding: '8rem 0' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
              <div className="reveal">
                <span className="tag" style={{ borderColor: '#ccc', color: '#888' }}>The 7-Day Sprint</span>
                <h2 className="display-lg mt-5 mb-6" style={{ color: '#080808' }}>
                  From idea to{' '}
                  <em style={{ fontStyle: 'italic' }}>live product</em>
                  <br />in 7 days.
                </h2>
                <p style={{ color: '#707068', lineHeight: 1.8, marginBottom: '1.25rem', maxWidth: '420px', fontSize: '0.975rem' }}>
                  We've perfected rapid prototyping, MVP development, and deployment-ready systems with speed and quality. No bloat. No over-engineering. Just fast, clean, scalable code.
                </p>
                <p style={{ color: '#707068', lineHeight: 1.8, maxWidth: '420px', fontSize: '0.975rem' }}>
                  Built for startups and founders who need to move fast, validate ideas, and get to market before the competition.
                </p>
                <Link href="/contact" className="btn-primary mt-10 inline-flex">
                  Let's sprint →
                </Link>
              </div>

              <div className="space-y-3 reveal" style={{ transitionDelay: '0.15s' }}>
                {[
                  { day: 'Day 1–2', label: 'Discovery & Architecture', desc: 'Requirements, tech stack, database design, wireframes.' },
                  { day: 'Day 3–4', label: 'Core Development', desc: 'Backend APIs, database, authentication, core features.' },
                  { day: 'Day 5–6', label: 'UI & Integration', desc: 'Frontend polish, third-party APIs, real-time features.' },
                  { day: 'Day 7', label: 'Deploy & Handoff', desc: 'CI/CD setup, AWS deployment, documentation, handover.' },
                ].map((step, i) => (
                  <div
                    key={step.day}
                    className="group flex gap-5 p-5 transition-all duration-300"
                    style={{
                      border: '1px solid #ddddd6',
                      borderRadius: '2px',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = '#ddddd6')}
                  >
                    <div
                      className="shrink-0 w-16 h-16 flex items-center justify-center"
                      style={{
                        border: '1px solid rgba(200,255,0,0.3)',
                        borderRadius: '2px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.6rem',
                        color: 'var(--accent)',
                        background: 'rgba(200,255,0,0.04)',
                        textAlign: 'center',
                        lineHeight: 1.4,
                      }}
                    >
                      {step.day}
                    </div>
                    <div className="flex flex-col justify-center">
                      <div style={{ fontWeight: 600, marginBottom: '0.2rem', fontSize: '0.95rem', color: '#080808' }}>{step.label}</div>
                      <div style={{ color: '#707068', fontSize: '0.85rem' }}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TECH STACK ── */}
        <section style={{ padding: '5rem 0 6rem', borderTop: '1px solid #ddddd6' }}>
          <div className="max-w-7xl mx-auto px-6">
            <p className="counter-text text-center mb-8" style={{ color: '#aaa' }}>
              Technologies we work with
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {['Next.js', 'React', 'Node.js', 'Flutter', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'OpenAI', 'Pinecone', 'GraphQL', 'Prisma', 'Tailwind'].map((tech) => (
                <span
                  key={tech}
                  className="tag transition-all duration-200"
                  style={{ borderColor: '#ddddd6', color: '#888' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLElement).style.color = '#080808'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = '#ddddd6'
                    ;(e.currentTarget as HTMLElement).style.color = '#888'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── WHY US (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '8rem 0' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16 reveal">
            <div>
              <span className="tag">Why Devlify</span>
              <h2 className="display-lg mt-5" style={{ color: '#fff' }}>
                Built different.<br />
                <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Delivered different.</em>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: '#1c1c1c' }}>
            {[
              { title: 'Full-stack & AI expertise', desc: 'One team that handles everything from backend APIs to AI agents — no handoffs, no gaps.' },
              { title: 'Startup-focused mindset', desc: 'We think like founders. Speed, constraints, and launch pressure are all things we understand deeply.' },
              { title: 'Clean, scalable architecture', desc: "Every codebase is structured for scale from day one. No technical debt you'll regret later." },
              { title: 'Fast execution', desc: 'Our 7-day sprint model means you go from idea to working product before most teams finish planning.' },
              { title: 'End-to-end ownership', desc: 'Design, develop, deploy, document. We own the whole journey so nothing falls through the cracks.' },
              { title: 'Transparent communication', desc: "Daily updates, open Slack channels, and weekly demos. You always know what's happening." },
            ].map((item, i) => (
              <div
                key={item.title}
                className="reveal group p-8"
                style={{ background: '#000', transitionDelay: `${i * 0.08}s` }}
              >
                <div
                  className="w-9 h-9 mb-6 flex items-center justify-center"
                  style={{ background: 'rgba(200,255,0,0.08)', borderRadius: '2px', border: '1px solid rgba(200,255,0,0.15)' }}
                >
                  <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 400, marginBottom: '0.75rem', color: '#fff', lineHeight: 1.2 }}>
                  {item.title}
                </h3>
                <p style={{ color: '#555', fontSize: '0.875rem', lineHeight: 1.75 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000', borderTop: '1px solid #1c1c1c', padding: '10rem 0' }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <span className="tag mb-8 mx-auto block w-fit">Get in touch</span>
          <h2 className="display-lg mb-8" style={{ color: '#fff' }}>
            Have an idea?
            <br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Let's build it.</em>
          </h2>
          <p style={{ color: '#555', maxWidth: '440px', margin: '0 auto 2.5rem', lineHeight: 1.8, fontSize: '0.975rem' }}>
            Open for freelance projects and startup collaborations. Tell us what you're building.
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: '0.95rem', padding: '1rem 2.8rem' }}>
            Start a conversation →
          </Link>
        </div>
      </section>

    </div>
  )
}
