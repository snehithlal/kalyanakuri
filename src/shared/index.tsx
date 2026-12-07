import { AnimatePresence, motion } from 'framer-motion'
import qrcode from 'qrcode-generator'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { EventItem, Invite } from '../data/types'
import { downloadIcs, googleCalendarUrl, mapUrl, toDate } from '../lib/dates'
import './shared.css'

/** True when the page should start already opened (thumbnails, "skip intro" links). */
export const StartOpen = createContext(false)

export const coupleOf = (i: Invite) => `${i.groom.first} & ${i.bride.first}`
export const mainEvent = (i: Invite) => i.events[Math.min(i.main, i.events.length - 1)]

/** Stable pseudo-random number in [0,1) for decorative layouts. */
export const rnd = (n: number) => { const x = Math.sin(n * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x) }

interface GateApi { opening: boolean; start: () => void }

/** The opening moment of a design. The invitation mounts once the animation begins. */
export function Gate({ cover, children, duration = 1800, tapAnywhere = true, label = 'Open invitation', className = '' }: {
  cover: (api: GateApi) => ReactNode; children: ReactNode; duration?: number; tapAnywhere?: boolean; label?: string; className?: string
}) {
  const startOpen = useContext(StartOpen)
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>(startOpen ? 'open' : 'closed')
  const start = () => setPhase((p) => (p === 'closed' ? 'opening' : p))
  useEffect(() => {
    if (phase !== 'opening') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setPhase('open'), reduce ? 50 : duration)
    return () => clearTimeout(t)
  }, [phase, duration])
  useEffect(() => {
    document.documentElement.style.overflow = phase === 'open' ? '' : 'hidden'
    if (phase !== 'closed') window.scrollTo(0, 0)
    return () => { document.documentElement.style.overflow = '' }
  }, [phase])
  return (
    <>
      {(phase === 'open' || phase === 'opening') && <div aria-hidden={phase !== 'open'}>{children}</div>}
      <AnimatePresence>
        {phase !== 'open' && (
          <motion.div className={`gate ${className} ${phase === 'opening' ? 'is-opening' : ''}`} initial={false} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
            onClick={tapAnywhere ? start : undefined}>
            {cover({ opening: phase === 'opening', start })}
            {tapAnywhere && phase === 'closed' && <button className="gate-sr" onClick={start}>{label}</button>}
            <button className="gate-skip" onClick={(e) => { e.stopPropagation(); setPhase('open') }}>Skip intro</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Reveal({ children, delay = 0, y = 28, x = 0, scale = 1, rotate = 0, className = '' }: {
  children: ReactNode; delay?: number; y?: number; x?: number; scale?: number; rotate?: number; className?: string
}) {
  const still = useContext(StartOpen)
  return (
    <motion.div className={className} initial={still ? false : { opacity: 0, y, x, scale, rotate }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function useCountdown(local: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const left = Math.max(0, toDate(local).getTime() - now) / 1000
  return { days: Math.floor(left / 86400), hours: Math.floor((left % 86400) / 3600), minutes: Math.floor((left % 3600) / 60), seconds: Math.floor(left % 60), done: left <= 0 }
}

export function Countdown({ to, className = '', labels = ['Days', 'Hours', 'Minutes', 'Seconds'] }: { to: string; className?: string; labels?: string[] }) {
  const c = useCountdown(to)
  if (c.done) return <p className={`cd-done ${className}`}>The celebration has begun</p>
  return (
    <div className={`cd ${className}`} role="timer">
      {[c.days, c.hours, c.minutes, c.seconds].map((v, i) => (
        <div className="cd-unit" key={labels[i]}><span className="cd-num">{String(v).padStart(2, '0')}</span><span className="cd-label">{labels[i]}</span></div>
      ))}
    </div>
  )
}

export function Actions({ ev, couple, className = '' }: { ev: EventItem; couple: string; className?: string }) {
  return (
    <div className={`acts ${className}`}>
      <a className="act act-main" href={mapUrl(ev)} target="_blank" rel="noreferrer">Directions</a>
      <a className="act" href={googleCalendarUrl(ev, couple)} target="_blank" rel="noreferrer">Google Calendar</a>
      <button className="act" onClick={() => downloadIcs(ev, couple)}>Apple / Other</button>
    </div>
  )
}

export function Qr({ text, size = 140, fg = '#111', bg = '#fff' }: { text: string; size?: number; fg?: string; bg?: string }) {
  const { n, path } = useMemo(() => {
    const q = qrcode(0, 'M'); q.addData(text); q.make()
    const n = q.getModuleCount(); let path = ''
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`
    return { n, path }
  }, [text])
  return (
    <svg className="qr" width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label="QR code for directions" shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill={bg} /><path d={path} fill={fg} />
    </svg>
  )
}

export function Dress({ invite, className = '' }: { invite: Invite; className?: string }) {
  return (
    <div className={`dress ${className}`}>
      <p className="dress-note">{invite.dress.note}</p>
      <ul>{invite.dress.colors.map((c) => <li key={c.name}><i style={{ background: c.hex }} />{c.name}</li>)}</ul>
    </div>
  )
}

export function Rsvp({ invite, label = 'RSVP on WhatsApp', className = '' }: { invite: Invite; label?: string; className?: string }) {
  if (!invite.rsvpPhone) return null
  const msg = `Hello! We would love to join the celebration of ${coupleOf(invite)}.`
  return <a className={`act act-main rsvp ${className}`} href={`https://wa.me/${invite.rsvpPhone}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">{label}</a>
}

export function Gallery({ photos, className = '', captions }: { photos: string[]; className?: string; captions?: string[] }) {
  const [at, setAt] = useState<number | null>(null)
  const move = (d: number) => setAt((v) => (v === null ? v : (v + d + photos.length) % photos.length))
  useEffect(() => {
    if (at === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setAt(null); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  })
  return (
    <>
      <div className={`gal ${className}`}>
        {photos.map((p, i) => (
          <Reveal key={i} className="gal-item" delay={(i % 3) * 0.08}>
            <button onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}><img src={p} alt={captions?.[i] ?? `Photo ${i + 1}`} loading={p.startsWith('data:') ? 'eager' : 'lazy'} /></button>
            {captions?.[i] && <span className="gal-cap">{captions[i]}</span>}
          </Reveal>
        ))}
      </div>
      {at !== null && (
        <div className="lb" onClick={() => setAt(null)} role="dialog" aria-modal="true">
          <img src={photos[at]} alt={`Photo ${at + 1}`} onClick={(e) => { e.stopPropagation(); move(1) }} />
          <button className="lb-x" aria-label="Close">×</button>
        </div>
      )}
    </>
  )
}

export function Particles({ count = 24, className, glyph }: { count?: number; className: string; glyph?: string }) {
  return (
    <div className={`particles ${className}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ left: `${rnd(i) * 100}%`, top: `${rnd(i + 40) * 100}%`, animationDelay: `${-rnd(i + 80) * 12}s`, animationDuration: `${7 + rnd(i + 120) * 8}s`, scale: `${0.5 + rnd(i + 160) * 0.8}` }}>{glyph}</span>
      ))}
    </div>
  )
}

/** The art style for a couple: the modern style uses evening wear. */
export const attireOf = (i: Invite): 'hindu' | 'muslim' | 'christian' | 'gala' => (i.tradition === 'modern' ? 'gala' : i.tradition)
