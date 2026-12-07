import { useEffect, useRef } from 'react'
import { day, longDate, month, time, timeRange, weekday } from '../lib/dates'
import { samplePhoto, samplePortrait } from '../art/photos'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, coupleOf, mainEvent, rnd } from '../shared'
import { googleCalendarUrl } from '../lib/dates'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './lilac-arch.css'

/** A small cluster of blooms and leaves, rotated into each corner of the cover. */
function Corner() {
  const bloom = (x: number, y: number, r: number, c: string) => (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="0" cy={-r * 0.75} rx={r * 0.42} ry={r * 0.8} fill={c} transform={`rotate(${i * 60})`} opacity=".9" />)}
      <circle r={r * 0.28} fill="#f0d060" />
    </g>
  )
  return (
    <svg viewBox="0 0 160 160" aria-hidden>
      <path d="M-4 18C40 22 80 50 110 110" stroke="#7b9a6e" strokeWidth="2" fill="none" />
      {[[34, 28], [58, 46], [80, 70], [98, 98]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="14" ry="5" fill="#8fae80" transform={`rotate(${28 + i * 14} ${x} ${y})`} opacity=".85" />)}
      {bloom(26, 34, 20, '#b79be0')}{bloom(70, 62, 15, '#d8c8f0')}{bloom(104, 108, 12, '#9b7ec8')}{bloom(14, 80, 11, '#d8c8f0')}
    </svg>
  )
}

const petals = Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * 360 + rnd(i) * 20, d: 130 + rnd(i + 9) * 150, s: 10 + rnd(i + 20) * 10, c: ['#d8c8f0', '#b79be0', '#f0d060', '#fff'][i % 4] }))

function ScrollThumb() {
  const thumb = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      thumb.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0))
    }
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  return <div className="la-track" aria-hidden><span ref={thumb} /></div>
}

export default function LilacArch({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const initials = `${invite.groom.first[0]}${invite.bride.first[0]}`
  const homeMap = (h: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h)}`
  return (
    <div className="la">
      <Gate duration={2300} className="la-gate" label="Open the invitation" cover={({ opening }) => (
        <>
          {['tl', 'tr', 'bl', 'br'].map((c) => <div key={c} className={`la-corner la-${c}`}><Corner /></div>)}
          <div className="la-cover">
            <p className="la-top">{words(invite).invitation}</p>
            <p className="la-cn">{invite.groom.first} <span>&</span> {invite.bride.first}</p>
            <div className="la-env">
              <div className="la-letter"><i /><i /><i /></div>
              <div className="la-front" />
              <div className="la-flap" />
              <div className="la-seal">
                <svg viewBox="0 0 120 120" aria-hidden>
                  <circle cx="60" cy="60" r="57" fill="#d4af37" /><circle cx="60" cy="60" r="57" fill="none" stroke="#f0d060" strokeWidth="2" />
                  <defs><path id="la-ring" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" /></defs>
                  <text fontFamily="Montserrat, sans-serif" fontSize="9" fontWeight="600" letterSpacing="3.4" fill="#3d1a6e"><textPath href="#la-ring">SAVE THE DATE · WITH LOVE · SAVE THE DATE ·</textPath></text>
                  <circle cx="60" cy="60" r="33" fill="#5b2d8e" />
                  <text x="60" y="71" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="34" fill="#f0d060">{initials}</text>
                </svg>
              </div>
              <div className="la-burst" aria-hidden>{petals.map((p, i) => <b key={i} style={{ ['--a' as string]: `${p.a}deg`, ['--d' as string]: `${p.d}px`, width: p.s, height: p.s * 1.3, background: p.c }} />)}</div>
            </div>
            <p className="la-date">{longDate(ev.start)}</p>
            <p className="la-time">{timeRange(ev)}</p>
            {!opening && <p className="gate-hint la-tap">Tap the seal to open</p>}
          </div>
        </>
      )}>
        <main className="inv la-inv">
          <div className="la-blobs" aria-hidden><i /><i /><i /></div>
          <ScrollThumb />

          <header className="la-hero">
            <p className="la-label">{words(invite).invitation}</p>
            <div className="la-arch"><img src={samplePhoto(3)} alt={couple} /></div>
            <h1>{invite.groom.first}</h1>
            <p className="la-sep" aria-hidden><i /><b /><i /></p>
            <h1>{invite.bride.first}</h1>
            <p className="la-when">{weekday(ev.start)}, {day(ev.start)} {month(ev.start)} {ev.start.slice(0, 4)}</p>
            <p className="la-when la-when2">{timeRange(ev)}</p>
            <a className="la-pill" href={googleCalendarUrl(ev, couple)} target="_blank" rel="noreferrer">Add to Google Calendar</a>
          </header>

          <section className="la-soft">
            <Reveal><p className="la-label">The big day</p><h2>Countdown</h2><p className="la-muted">{invite.blessing}</p></Reveal>
            <Reveal delay={0.1}><Countdown to={ev.start} className="la-cd" labels={['Days', 'Hours', 'Mins', 'Secs']} /></Reveal>
          </section>

          <section className="la-soft">
            <Reveal><p className="la-label">With immense joy</p><h3 className="la-caps">We invite you</h3><p className="la-muted">{invite.inviteLine}</p></Reveal>
            {[{ p: invite.groom, k: 'groom' as const, h: 0 }, { p: invite.bride, k: 'bride' as const, h: 1 }].map(({ p, k, h }) => (
              <Reveal key={k} className="la-person">
                <div className="la-frame"><i /><i /><div><img src={samplePortrait(k, h)} alt={p.full} /></div></div>
                <h2>{p.first}</h2>
                <p className="la-parents">{p.full}<br />{p.parents}</p>
                <a className="la-home" href={homeMap(p.home)} target="_blank" rel="noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></svg>
                  Home location
                </a>
                <p className="la-parents la-town">{p.home}</p>
              </Reveal>
            ))}
          </section>

          {invite.events.map((e) => (
            <section key={e.id} className="la-soft la-event">
              <Reveal>
                <svg width="72" height="44" viewBox="0 0 72 44" fill="none" aria-hidden><circle cx="26" cy="22" r="18" stroke="#5b2d8e" strokeWidth="2.5" opacity=".85" /><circle cx="46" cy="22" r="18" stroke="#5b2d8e" strokeWidth="2.5" opacity=".85" /><circle cx="26" cy="22" r="12" stroke="#d4af37" strokeWidth="1.2" opacity=".6" /><circle cx="46" cy="22" r="12" stroke="#d4af37" strokeWidth="1.2" opacity=".6" /></svg>
                <div className="la-card">
                  <p className="la-label">{weekday(e.start)}</p>
                  <h2>{e.title}</h2>
                  <p className="la-bigdate"><b>{day(e.start)}</b><span>{month(e.start)} {e.start.slice(0, 4)}</span></p>
                  <p className="la-evtime">{time(e.start)} – {time(e.end)}</p>
                  <p className="la-venue"><b>{e.venue}</b><br />{e.address}</p>
                  <Actions ev={e} couple={couple} />
                </div>
              </Reveal>
            </section>
          ))}

          <section className="la-soft">
            <Reveal><p className="la-label">Moments</p><h2>Gallery</h2></Reveal>
            <Gallery photos={invite.photos} className="la-gal" />
          </section>

          <footer className="la-soft la-foot">
            <Reveal>
              <h2>{couple}</h2>
              <p className="la-muted">{invite.closing}</p>
              <Dress invite={invite} className="la-dress" />
              <Rsvp invite={invite} className="la-rsvp" />
            </Reveal>
          </footer>

          <div className="la-fab-wrap"><a className="la-fab" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ev.venue} ${ev.address}`)}`} target="_blank" rel="noreferrer" aria-label="Open venue in maps">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
          </a></div>
        </main>
      </Gate>
    </div>
  )
}
