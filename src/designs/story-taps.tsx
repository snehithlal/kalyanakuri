import { AnimatePresence, motion } from 'framer-motion'
import { useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Couple } from '../art/Couple'
import { day, longDate, mapUrl, month, timeRange, weekday, year } from '../lib/dates'
import { Actions, Countdown, Dress, Gate, Qr, Rsvp, StartOpen, attireOf, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './story-taps.css'

const SECONDS = 6

export default function StoryTaps({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const still = useContext(StartOpen)
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)
  const held = useRef(0)
  const attire = attireOf(invite)

  const slides: { tone: string; photo?: string; body: ReactNode; stay?: boolean }[] = [
    { tone: 'sunset', body: <><p className="st-small">{invite.blessing}</p><h1>{invite.groom.first}<br /><span>&</span><br />{invite.bride.first}</h1><p>{words(invite).lead}</p></> },
    { tone: 'berry', body: <><Couple attire={attire} width={230} />{[invite.groom, invite.bride].map((p) => <div key={p.first}><h3>{p.full}</h3><p>{p.parents}</p></div>)}</> },
    ...invite.story.map((s, i) => ({ tone: 'photo', photo: invite.photos[i % invite.photos.length], body: <div className="st-caption"><p className="st-small">{s.when}</p><h2>{s.title}</h2><p>{s.text}</p></div> })),
    { tone: 'lime', body: <><p className="st-small">{weekday(ev.start)}</p><p className="st-day">{day(ev.start)}</p><h2>{month(ev.start)} {year(ev.start)}</h2><Countdown to={ev.start} className="st-cd" /></> },
    ...invite.events.map((e, i) => ({ tone: ['ocean', 'berry', 'sunset'][i % 3], stay: true, body: <><p className="st-small">Event {i + 1} of {invite.events.length}</p><h2>{e.title}</h2><p>{longDate(e.start)}<br />{timeRange(e)}</p><div className="st-card"><p><b>{e.venue}</b><br />{e.address}</p><Qr text={mapUrl(e)} size={130} fg="#1b1030" /><Actions ev={e} couple={couple} /></div></> })),
    { tone: 'ocean', stay: true, body: <><h2>What to wear</h2><div className="st-card"><Dress invite={invite} /></div></> },
    { tone: 'sunset', stay: true, body: <><h2>{invite.closing}</h2><h3>{couple}</h3><Rsvp invite={invite} label="Reply: we’re coming!" /><button className="act" onClick={() => setAt(0)}>Watch again</button></> },
  ]
  const slide = slides[at]
  const go = (d: number) => setAt((v) => Math.min(slides.length - 1, Math.max(0, v + d)))
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  })

  const tap = (e: React.PointerEvent) => {
    setPaused(false)
    if ((e.target as HTMLElement).closest('a,button') || Date.now() - held.current > 350) return
    const r = e.currentTarget.getBoundingClientRect()
    go(e.clientX - r.left < r.width * 0.32 ? -1 : 1)
  }

  return (
    <div className="st">
      <Gate duration={900} className="st-gate" label="Start the story" cover={() => (
        <div className="st-gatewrap">
          <div className="st-ring"><span>{invite.groom.first[0]}&{invite.bride.first[0]}</span></div>
          <h2>{couple}</h2><p>{words(invite).story}</p><p className="gate-hint">Tap to watch</p>
        </div>
      )}>
        <main className={`inv st-inv ${paused ? 'paused' : ''}`}>
          <div className="st-bars">
            {slides.map((_, i) => <div key={i}>{i < at && <i className="full" />}{i === at && <i key={at} className={slide.stay || still ? 'full' : 'run'} style={{ animationDuration: `${SECONDS}s` }} onAnimationEnd={() => go(1)} />}</div>)}
          </div>
          <div className="st-view" onPointerDown={() => { held.current = Date.now(); setPaused(true) }} onPointerUp={tap} onPointerCancel={() => setPaused(false)}>
            <AnimatePresence initial={false}>
              <motion.section key={at} className={`st-slide ${slide.tone}`} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                {slide.photo && <img className="st-bg" src={slide.photo} alt="" />}
                <div className="st-inner">{slide.body}</div>
              </motion.section>
            </AnimatePresence>
          </div>
          <div className="st-foot"><button onClick={() => go(-1)} disabled={at === 0} aria-label="Previous">‹</button><span>Tap to move · hold to pause</span><button onClick={() => go(1)} disabled={at === slides.length - 1} aria-label="Next">›</button></div>
        </main>
      </Gate>
    </div>
  )
}
