'use client'
import { useEffect } from 'react'
import Link from 'next/link'

const services = [
  {
    number: '01',
    title: 'Web Development',
    subtitle: 'SaaS & Scalable Systems',
    description: 'We architect and build web applications that scale. From complex SaaS platforms to high-performance marketing sites — we handle the full stack from database design to CDN optimization.',
    features: ['Custom SaaS platforms', 'High-performance web apps', 'Microservices architecture', 'REST APIs & GraphQL', 'Real-time systems with WebSockets', 'Node.js, Next.js, PostgreSQL, MongoDB'],
    accent: '#c8ff00',
  },
  {
    number: '02',
    title: 'Mobile App Development',
    subtitle: 'Cross-Platform & Native',
    description: 'Cross-platform Flutter apps that feel native on iOS and Android. We build for performance, offline-first capability, and seamless UX — with all the real-time integrations your users need.',
    features: ['Flutter cross-platform apps', 'Native-like performance', 'Offline-first architecture', 'Push notifications & real-time', 'App Store & Play Store deployment', 'API integrations'],
    accent: '#6ee7b7',
  },
  {
    number: '03',
    title: 'AI & Autonomous Systems',
    subtitle: 'LLMs, Agents & Automation',
    description: 'From chatbots to fully autonomous AI agents — we build intelligent systems that work. LLM fine-tuning, RAG pipelines with vector databases, custom automation, and AI-powered product features.',
    features: ['Custom AI agents & automation', 'LLM fine-tuning (OpenAI, Llama)', 'RAG with Pinecone & Weaviate', 'AI chatbots & assistants', 'Business process automation', 'Python, LangChain, OpenAI API'],
    accent: '#a78bfa',
  },
  {
    number: '04',
    title: 'Chatbots & Extensions',
    subtitle: 'Intelligent User Interfaces',
    description: "We build intelligent chat interfaces, browser extensions, and desktop apps that enhance workflows. Whether it's a support bot, a productivity tool, or an automation layer — we craft it to work.",
    features: ['AI chatbots for support & sales', 'Business process automation', 'Chrome & browser extensions', 'Desktop applications (Electron)', 'WhatsApp & Telegram bots', 'Workflow integrations'],
    accent: '#f59e0b',
  },
  {
    number: '05',
    title: 'DevOps & Infrastructure',
    subtitle: 'Cloud, CI/CD & Scale',
    description: "Infrastructure that doesn't keep you up at night. We design and implement cloud architecture, containerization, CI/CD pipelines, and monitoring so your product stays up and scales with demand.",
    features: ['Docker containerization', 'CI/CD pipelines (GitHub Actions)', 'AWS deployment & management', 'Kubernetes orchestration', 'Performance monitoring & alerts', 'Cost optimization'],
    accent: '#38bdf8',
  },
]

export default function ServicesPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.scroll-reveal, .reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      {/* ── HEADER (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '10rem 0 7rem' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <span className="tag reveal" style={{ display: 'block', width: 'fit-content', marginBottom: '1.5rem' }}>Services</span>
          <h1 className="display-xl reveal" style={{ maxWidth: '750px', color: '#fff', transitionDelay: '0.08s' }}>
            Everything you need
            <br />
            to{' '}
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>build and ship</em>
          </h1>
          <p className="reveal" style={{ color: '#555', maxWidth: '480px', lineHeight: 1.8, fontSize: '1rem', marginTop: '2rem', transitionDelay: '0.16s' }}>
            Full-stack engineering, AI systems, mobile apps, and DevOps — all under one roof. We cover the complete product lifecycle.
          </p>
        </div>
      </section>

      {/* ── SERVICES LIST (LIGHT) ── */}
      <div className="theme-light" data-nav-theme="light" style={{ background: '#f4f4f0', color: '#080808' }}>
        <section style={{ padding: '0 0 7rem' }}>
          <div className="max-w-7xl mx-auto px-6">
            {services.map((service, i) => (
              <div
                key={service.number}
                className="reveal group"
                style={{
                  borderBottom: '1px solid #ddddd6',
                  padding: '4.5rem 0',
                  transitionDelay: `${i * 0.07}s`,
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Number */}
                  <div className="md:col-span-1">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#aaa', letterSpacing: '0.1em' }}>
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="md:col-span-4">
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)',
                        fontWeight: 300,
                        color: '#080808',
                        lineHeight: 1.05,
                        letterSpacing: '-0.02em',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {service.title}
                    </h2>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: service.accent,
                      }}
                    >
                      {service.subtitle}
                    </span>
                  </div>

                  {/* Description + features */}
                  <div className="md:col-span-5">
                    <p style={{ color: '#707068', lineHeight: 1.8, marginBottom: '1.75rem', fontSize: '0.95rem' }}>
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-center gap-2.5">
                          <span style={{ color: service.accent, fontSize: '0.45rem', flexShrink: 0 }}>●</span>
                          <span style={{ fontSize: '0.83rem', color: '#707068' }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="md:col-span-2 flex items-start justify-end">
                    <Link
                      href="/contact"
                      className="btn-outline opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ borderColor: '#ccc', color: '#080808', fontSize: '0.78rem', padding: '0.6rem 1.2rem', whiteSpace: 'nowrap' }}
                    >
                      Get a quote →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section style={{ padding: '7rem 0', borderTop: '1px solid #ddddd6' }}>
          <div className="max-w-7xl mx-auto px-6">
            <span className="tag reveal" style={{ borderColor: '#ccc', color: '#888', display: 'block', width: 'fit-content', marginBottom: '4rem' }}>How we work</span>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-px" style={{ background: '#ddddd6' }}>
              {[
                { step: '1', title: 'Discovery', desc: 'We learn your goals, constraints, and user needs. Then design the architecture.' },
                { step: '2', title: 'Sprint', desc: 'Fast, focused development in daily cycles with constant communication.' },
                { step: '3', title: 'Review', desc: 'You review, we refine. Demos every 2 days so there are no surprises.' },
                { step: '4', title: 'Launch', desc: 'Deploy to production with CI/CD, docs, and a full handoff package.' },
              ].map((s, i) => (
                <div key={s.step} className="reveal p-8" style={{ background: '#f4f4f0', transitionDelay: `${i * 0.08}s` }}>
                  <div
                    className="w-10 h-10 flex items-center justify-center mb-6"
                    style={{
                      border: '1px solid rgba(200,255,0,0.35)',
                      borderRadius: '2px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--accent)',
                      background: 'rgba(200,255,0,0.06)',
                    }}
                  >
                    {s.step}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.75rem', color: '#080808', fontWeight: 400 }}>
                    {s.title}
                  </h3>
                  <p style={{ color: '#707068', fontSize: '0.875rem', lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── CTA (DARK) ── */}
      <section
        data-nav-theme="dark"
        style={{ background: '#000000', padding: '9rem 0', textAlign: 'center', borderTop: '1px solid #1c1c1c' }}
      >
        <div className="max-w-xl mx-auto px-6 reveal">
          <h2 className="display-md mb-5" style={{ color: '#fff' }}>Ready to get started?</h2>
          <p style={{ color: '#555', marginBottom: '2.5rem', lineHeight: 1.8, fontSize: '0.975rem' }}>
            Tell us about your project and we'll put together a tailored proposal within 24 hours.
          </p>
          <Link href="/contact" className="btn-primary" style={{ padding: '1rem 2.5rem' }}>
            Get a free proposal →
          </Link>
        </div>
      </section>
    </div>
  )
}
