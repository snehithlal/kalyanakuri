import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import { Couple } from '../art/Couple'
import { longDate, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Rsvp, attireOf, coupleOf, mainEvent } from '../shared'
import type { DesignProps } from './types'
import './storybook.css'

export default function Storybook({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const [[at, dir], setAt] = useState<[number, number]>([0, 1])
  const touch = useRef(0)
  const attire = attireOf(invite)

  const pages: { head: string; body: ReactNode }[] = [
    { head: 'Prologue', body: <><Couple attire={attire} width={170} /><h1>{invite.groom.first} <em>&</em> {invite.bride.first}</h1><p>{invite.inviteLine}.</p><p className="sb-hint">Turn the page →</p></> },
    { head: 'The characters', body: <>{[invite.groom, invite.bride].map((p) => <div key={p.first}><h2>{p.full}</h2><p>{p.parents}<br /><em>{p.home}</em></p></div>)}</> },
    ...invite.story.map((s, i) => ({ head: `Chapter ${i + 1} · ${s.when}`, body: <><img src={invite.photos[i % invite.photos.length]} alt="" /><h2>{s.title}</h2><p className="sb-drop">{s.text}</p></> })),
    { head: 'The big day', body: <><h2>{ev.title}</h2><p className="sb-big">{longDate(ev.start)}</p><p>{time(ev.start)}<br />{ev.venue}</p><Countdown to={ev.start} className="sb-cd" /></> },
    ...invite.events.map((e) => ({ head: 'Where to find us', body: <><h2>{e.title}</h2><p>{longDate(e.start)}<br />{timeRange(e)}</p><p><b>{e.venue}</b><br />{e.address}</p><Actions ev={e} couple={couple} /></> })),
    { head: 'The pictures', body: <Gallery photos={invite.photos} className="sb-gal" /> },
    { head: 'To be continued', body: <><p>{invite.closing}.</p><Dress invite={invite} /><h1>{couple}</h1><Rsvp invite={invite} /></> },
  ]
  const turn = (d: number) => setAt(([v]) => { const n = Math.min(pages.length - 1, Math.max(0, v + d)); return [n, d] })

  return (
    <div className="sb">
      <Gate duration={1700} className="sb-gate" label="Open the book" cover={() => (
        <div className="sb-book">
          <div className="sb-pageunder" />
          <div className="sb-cover"><div className="sb-frame"><p>A love story</p><h2>{invite.groom.first}<br />&<br />{invite.bride.first}</h2><p className="gate-hint">Tap to open</p></div></div>
        </div>
      )}>
        <main className="inv sb-inv">
          <p className="sb-title">The story of {couple}</p>
          <div className="sb-stage" onTouchStart={(e) => (touch.current = e.touches[0].clientX)} onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 55) turn(dx < 0 ? 1 : -1) }}>
            <AnimatePresence initial={false} custom={dir}>
              <motion.article key={at} className="sb-page" custom={dir}
                variants={{ enter: (d: number) => (d > 0 ? { rotateY: 0, zIndex: 1 } : { rotateY: -105, zIndex: 3 }), mid: { rotateY: 0, zIndex: 2 }, exit: (d: number) => (d > 0 ? { rotateY: -105, zIndex: 3 } : { rotateY: 0, zIndex: 1 }) }}
                initial="enter" animate="mid" exit="exit" transition={{ duration: 0.75, ease: [0.45, 0, 0.25, 1] }}>
                <p className="sb-head">{pages[at].head}</p>
                <div className="sb-body">{pages[at].body}</div>
                <p className="sb-no">{at + 1}</p>
              </motion.article>
            </AnimatePresence>
          </div>
          <nav className="sb-nav">
            <button onClick={() => turn(-1)} disabled={at === 0}>← Back</button>
            <span>{at + 1} / {pages.length}</span>
            <button onClick={() => turn(1)} disabled={at === pages.length - 1}>Next →</button>
          </nav>
        </main>
      </Gate>
    </div>
  )
}
