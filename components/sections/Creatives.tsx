'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, posters, type Category } from '@/lib/posters'

type Filter = 'All' | Category

const ease = [0.22, 1, 0.36, 1] as const

export default function Creatives() {
  const ref = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState<Filter>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === 'All' ? posters : posters.filter(p => p.category === filter)),
    [filter]
  )

  const tabs: { label: Filter; count: number }[] = useMemo(
    () => [
      { label: 'All', count: posters.length },
      ...categories.map(c => ({
        label: c as Filter,
        count: posters.filter(p => p.category === c).length,
      })),
    ],
    []
  )

  const active = activeIndex !== null ? visible[activeIndex] : null

  const close = useCallback(() => setActiveIndex(null), [])
  const step = useCallback(
    (dir: 1 | -1) =>
      setActiveIndex(i =>
        i === null ? i : (i + dir + visible.length) % visible.length
      ),
    [visible.length]
  )

  // Reveal the section header on scroll
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        }),
      { threshold: 0.08 }
    )
    el.querySelectorAll('.reveal').forEach(c => obs.observe(c))
    return () => obs.disconnect()
  }, [])

  // Lock page scroll while the lightbox is open
  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  // Keyboard: Esc closes, arrows navigate
  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, close, step])

  const navBtn: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(8,8,8,0.35)',
    border: '1px solid #333',
    color: '#f5f5f0',
    width: 44,
    height: 44,
    fontSize: 18,
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
  }

  return (
    <>
      <section
        id="creatives"
        ref={ref}
        style={{ padding: '140px 48px', borderTop: '1px solid #1c1c1c' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Header */}
          <div className="reveal" style={{ marginBottom: 56 }}>
            <div className="section-label" style={{ marginBottom: 20 }}>
              Creatives
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(32px, 4vw, 56px)',
                fontWeight: 400,
                color: '#f5f5f0',
              }}
            >
              Design work.
            </h2>
          </div>

          {/* Category pills */}
          <div
            role="tablist"
            aria-label="Poster categories"
            style={{
              display: 'flex',
              gap: 8,
              overflowX: 'auto',
              paddingBottom: 8,
              marginBottom: 40,
              scrollbarWidth: 'none',
            }}
          >
            {tabs.map(tab => {
              const on = filter === tab.label
              return (
                <button
                  key={tab.label}
                  role="tab"
                  aria-selected={on}
                  data-hover
                  onClick={() => setFilter(tab.label)}
                  style={{
                    flexShrink: 0,
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 8,
                    padding: '10px 18px',
                    background: on ? '#c8b89a14' : 'transparent',
                    border: `1px solid ${on ? '#c8b89a' : '#222'}`,
                    color: on ? '#c8b89a' : '#777',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition:
                      'color 0.25s ease, border-color 0.25s ease, background 0.25s ease',
                  }}
                >
                  {tab.label}
                  <span style={{ fontSize: 9, opacity: 0.55 }}>{tab.count}</span>
                </button>
              )
            })}
          </div>

          {/* Grid */}
          <motion.div
            layout
            style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: 2,
            }}
          >
            <AnimatePresence mode="popLayout">
              {visible.map((poster, i) => (
                <motion.div
                  key={poster.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease, delay: Math.min(i, 8) * 0.04 }}
                  className="poster-card"
                  data-hover
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${poster.title}`}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveIndex(i)
                    }
                  }}
                  style={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    background: '#111',
                  }}
                >
                  <Image
                    src={poster.src}
                    alt={poster.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <div
                    className="poster-label"
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0 0',
                      padding: '48px 20px 18px',
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.75), transparent)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: '#f5f5f0',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {poster.title}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9,
                          color: '#c8b89a',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          marginTop: 4,
                        }}
                      >
                        {poster.category}
                      </div>
                    </div>
                    <span style={{ color: '#c8b89a', fontSize: 18 }}>↗</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <style>{`
        .poster-card img { transition: transform 0.6s ease, filter 0.4s ease; }
        .poster-card:hover img,
        .poster-card:focus-visible img { transform: scale(1.04); filter: brightness(0.7); }
        .poster-card .poster-label { opacity: 0; transition: opacity 0.3s ease; }
        .poster-card:hover .poster-label,
        .poster-card:focus-visible .poster-label { opacity: 1; }
        .poster-card:focus-visible { outline: 1px solid #c8b89a; outline-offset: -1px; }
      `}</style>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 24px',
              backdropFilter: 'blur(24px) saturate(0.6)',
              WebkitBackdropFilter: 'blur(24px) saturate(0.6)',
              background: 'rgba(8, 8, 8, 0.75)',
            }}
          >
            {/* Title block: top right, outside the image */}
            <div
              style={{
                position: 'absolute',
                top: 'clamp(20px, 4vw, 48px)',
                right: 'clamp(20px, 4vw, 48px)',
                maxWidth: '55vw',
                textAlign: 'right',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(18px, 2.5vw, 28px)',
                  fontWeight: 400,
                  color: '#fff',
                  textShadow: '0 2px 16px rgba(0,0,0,0.8)',
                  marginBottom: 4,
                }}
              >
                {active.title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  color: '#fff',
                  opacity: 0.85,
                  textShadow: '0 2px 12px rgba(0,0,0,0.8)',
                  textTransform: 'uppercase',
                }}
              >
                {active.category} · {active.subtitle}
              </div>
            </div>

            {/* Close */}
            <button
              onClick={e => {
                e.stopPropagation()
                close()
              }}
              style={{
                position: 'absolute',
                top: 'clamp(20px, 4vw, 48px)',
                left: 'clamp(20px, 4vw, 48px)',
                background: 'none',
                border: '1px solid #333',
                color: '#999',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.12em',
                padding: '8px 16px',
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              ✕ Close
            </button>

            {/* Prev / next */}
            {visible.length > 1 && (
              <>
                <button
                  aria-label="Previous poster"
                  onClick={e => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  style={{ ...navBtn, left: 'clamp(12px, 3vw, 40px)' }}
                >
                  ←
                </button>
                <button
                  aria-label="Next poster"
                  onClick={e => {
                    e.stopPropagation()
                    step(1)
                  }}
                  style={{ ...navBtn, right: 'clamp(12px, 3vw, 40px)' }}
                >
                  →
                </button>
              </>
            )}

            {/* Image */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              onClick={e => e.stopPropagation()}
              style={{
                position: 'relative',
                height: 'min(78vh, 110vw)',
                aspectRatio: '3/4',
                boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
              }}
            >
              <Image
                src={active.src}
                alt={active.title}
                fill
                sizes="(max-width: 768px) 90vw, 700px"
                style={{ objectFit: 'contain' }}
              />
            </motion.div>

            {/* Counter */}
            <div
              style={{
                position: 'absolute',
                bottom: 24,
                left: 0,
                right: 0,
                textAlign: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.2em',
                color: '#999',
                pointerEvents: 'none',
              }}
            >
              {String((activeIndex ?? 0) + 1).padStart(2, '0')} /{' '}
              {String(visible.length).padStart(2, '0')}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}