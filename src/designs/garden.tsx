import { useEffect, useRef } from 'react'
import { samplePhoto, samplePortrait } from '../art/photos'
import { day, longDate, month, time, weekday } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Particles, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './garden.css'

/**
 * One layout, three colourways: a full-photo cover, falling petals, glass or raised cards,
 * a top bar that appears on scroll and a map button. Each theme sets the colours,
 * the envelope and the style of the couple and event cards.
 */
export interface GardenTheme {
  key: string
  cream: string; surface: string; main: string; deep: string; gold: string; goldLight: string; goldDeep: string; ink: string; inkSoft: string; tint: string
  /** Envelope paper, page behind it, wax colours (light to dark) */
  paper: [string, string]; stage: string; wax: [string, string, string]
  petals: string[]
  hero: 'gold' | 'white'
  card: 'glass' | 'raised'
  couple: 'arch' | 'editorial'
  roses: boolean
  photo: number
  welcome: string
}

function Sprig() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
      <path d="M0 34C2 22-2 12 0 0" />
      {[0, 1, 2].map((i) => { const y = 26 - i * 8, s = 1 - i * 0.18; return (
        <g key={i}><path d={`M0 ${y}C${-7 * s} ${y - 2} ${-10 * s} ${y - 7} ${-4 * s} ${y - 9}C${-s} ${y - 7} ${-s} ${y - 3} 0 ${y}`} /><path d={`M0 ${y - 4}C${7 * s} ${y - 6} ${10 * s} ${y - 11} ${4 * s} ${y - 13}C${s} ${y - 11} ${s} ${y - 7} 0 ${y - 4}`} /></g>
      ) })}
      <g transform="translate(0 -3)">{Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx="0" cy="-3.6" rx="2.1" ry="3.6" transform={`rotate(${i * 72})`} />)}<circle r="1.1" /></g>
    </g>
  )
}

/** Faint pressed-into-the-paper sprigs across the envelope. */
function Emboss() {
  const at = [[40, 38, -18, 1.1], [150, 26, 12, 0.8], [250, 44, 24, 1], [60, 120, 8, 0.9], [200, 128, -14, 1.05], [300, 118, 18, 0.85], [110, 192, 4, 0.9], [255, 196, -26, 0.8]]
  return (
    <svg className="gd-emboss" viewBox="0 0 340 230" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {at.map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Sprig /></g>)}
    </svg>
  )
}

function Rose({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <circle r="17" fill="#fffdf8" stroke="#d9d2c3" strokeWidth=".8" />
      <path d="M-12 -2q4-12 14-10 10 2 10 12-2 10-12 10" fill="none" stroke="#cfc7b6" strokeWidth=".9" />
      <path d="M-6 0q2-7 8-6 6 1 5 7-1 6-7 5" fill="none" stroke="#c4bba8" strokeWidth=".9" />
      <circle r="2.2" fill="#e8dfca" />
    </g>
  )
}

function RoseCluster({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`gd-roses ${flip ? 'gd-roses-b' : ''}`} viewBox="0 0 130 120" aria-hidden>
      {[[20, 54, -30], [52, 28, 10], [86, 40, 40], [30, 92, 0]].map(([x, y, r], i) => <ellipse key={i} cx={x + 6} cy={y + 12} rx="24" ry="8" fill="#5f7d66" transform={`rotate(${r} ${x} ${y})`} opacity=".9" />)}
      <Rose x={44} y={50} s={1.35} /><Rose x={82} y={30} s={1} r={20} /><Rose x={24} y={22} s={.85} r={-15} /><Rose x={92} y={74} s={.8} r={10} />
    </svg>
  )
}

function Wax({ c }: { c: [string, string, string] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden style={{ overflow: 'visible' }}>
      <defs><radialGradient id="gd-wax" cx="36%" cy="30%" r="78%"><stop offset="0" stopColor={c[0]} /><stop offset=".48" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient></defs>
      <ellipse cx="18" cy="76" rx="7" ry="5" fill={c[2]} opacity=".9" /><ellipse cx="84" cy="40" rx="6" ry="4.4" fill={c[2]} opacity=".85" />
      <path d="M50 6C66 5 82 14 89 29c7 14 6 26 1 39-5 13-18 24-34 26-15 2-31-3-41-15C5 67 3 51 7 37 12 21 27 8 42 6z" fill="url(#gd-wax)" />
      <ellipse cx="36" cy="30" rx="19" ry="14" fill="rgba(255,255,255,.16)" transform="rotate(-24 36 30)" />
      <g transform="translate(50 50)" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1.15" strokeLinecap="round">
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="0" cy="-11" rx="4.6" ry="10.5" transform={`rotate(${i * 60})`} />)}<circle r="3.4" /><path d="M-19 17C-9 12 9 12 19 17" strokeWidth=".9" opacity=".75" />
      </g>
    </svg>
  )
}

function Divider({ className = '' }: { className?: string }) {
  return (
    <svg className={`gd-div ${className}`} viewBox="0 0 260 30" aria-hidden fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M10 15C50 15 70 6 110 15M250 15C210 15 190 6 150 15" strokeWidth="1" />
      {[28, 52, 76, 100].map((x, i) => <path key={i} d={`M${x} 15c3-7 9-8 12-5-3 5-8 6-12 5`} strokeWidth=".9" opacity=".75" />)}
      {[232, 208, 184, 160].map((x, i) => <path key={i} d={`M${x} 15c-3-7-9-8-12-5 3 5 8 6 12 5`} strokeWidth=".9" opacity=".75" />)}
      <g transform="translate(130 15)">{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cy="-5" rx="2.6" ry="5" transform={`rotate(${i * 60})`} strokeWidth=".9" />)}<circle r="1.8" fill="currentColor" /></g>
    </svg>
  )
}

function Paisley({ flip = false, vflip = false }: { flip?: boolean; vflip?: boolean }) {
  return (
    <svg className="gd-paisley" width="34" height="34" viewBox="0 0 36 36" style={{ transform: `${flip ? 'scaleX(-1)' : ''} ${vflip ? 'scaleY(-1)' : ''}` }} aria-hidden>
      <path d="M3 3Q14 5 18 14 22 22 14 30M3 3Q5 13 13 14M3 3H10M3 3V10" stroke="currentColor" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <circle cx="3" cy="3" r="1.4" fill="currentColor" /><circle cx="14" cy="30" r="1.6" fill="currentColor" opacity=".85" />
    </svg>
  )
}

/** Sparkles that follow a mouse pointer. Touch screens get none. */
function CursorTrail({ color }: { color: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current; if (!cv || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const ctx = cv.getContext('2d')!; const pts: { x: number; y: number; life: number; v: number }[] = []; let raf = 0
    const size = () => { cv.width = innerWidth; cv.height = innerHeight }; size()
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; pts.push({ x: e.clientX, y: e.clientY, life: 1, v: Math.random() * 0.6 + 0.2 }); if (!raf) raf = requestAnimationFrame(tick) }
    const tick = () => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]; p.life -= 0.035; p.y += p.v
        if (p.life <= 0) { pts.splice(i, 1); continue }
        ctx.globalAlpha = p.life * 0.7; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + p.life * 2.4, 0, 6.3); ctx.fill()
      }
      raf = pts.length ? requestAnimationFrame(tick) : 0
    }
    addEventListener('pointermove', move); addEventListener('resize', size)
    return () => { removeEventListener('pointermove', move); removeEventListener('resize', size); cancelAnimationFrame(raf) }
  }, [color])
  return <canvas ref={ref} className="gd-trail" aria-hidden />
}

function TopBar({ links }: { links: [string, string][] }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      bar.current?.classList.toggle('on', scrollY > innerHeight * 0.55)
      bar.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0))
    }
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  return (
    <div className="gd-nav-wrap">
      <nav ref={bar} className="gd-nav" aria-label="Sections">
        <div>{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }}>{label}</a>)}</div>
        <i />
      </nav>
    </div>
  )
}

export default function Garden({ invite, theme }: DesignProps & { theme: GardenTheme }) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const t = theme
  const vars = { ['--cream' as string]: t.cream, ['--surface' as string]: t.surface, ['--main' as string]: t.main, ['--deep' as string]: t.deep, ['--gold' as string]: t.gold, ['--gold-l' as string]: t.goldLight, ['--gold-d' as string]: t.goldDeep, ['--ink' as string]: t.ink, ['--ink-s' as string]: t.inkSoft, ['--tint' as string]: t.tint, ['--accent' as string]: t.main, ['--accent-ink' as string]: '#fff', ['--p0' as string]: t.petals[0], ['--p1' as string]: t.petals[1], ['--p2' as string]: t.petals[2], ['--p3' as string]: t.petals[3] }
  const sub = words(invite).lead
  const people = [{ p: invite.groom, k: 'groom' as const, role: 'The Groom' }, { p: invite.bride, k: 'bride' as const, role: 'The Bride' }]
  return (
    <div className={`gd gd-${t.key} gd-card-${t.card}`} style={vars}>
      <Gate duration={2300} className="gd-gate" label="Open the invitation" cover={({ opening }) => (
        <div className="gd-stage" style={{ background: t.stage }}>
          <div className="gd-env">
            <div className="gd-paper" style={{ background: `linear-gradient(155deg, ${t.paper[0]}, ${t.paper[1]})` }} />
            <Emboss />
            <div className="gd-letter">
              <p>You are invited</p>
              <b className="gd-foil">{invite.groom.first} &amp; {invite.bride.first}</b>
              <i />
              <span>{longDate(ev.start)}</span>
            </div>
            <div className="gd-fold gd-fl" style={{ background: t.paper[1] }} /><div className="gd-fold gd-fr" style={{ background: t.paper[1] }} /><div className="gd-fold gd-fb" style={{ background: t.paper[0] }} />
            <div className="gd-fold gd-ft" style={{ background: `linear-gradient(${t.paper[0]}, ${t.paper[1]})` }} />
            <div className="gd-seal"><Wax c={t.wax} /></div>
            {t.roses && <><RoseCluster /><RoseCluster flip /></>}
          </div>
          {!opening && <p className="gate-hint gd-hint">Tap the envelope to open</p>}
        </div>
      )}>
        <main className="inv gd-inv">
          <CursorTrail color={t.gold} />
          <Particles count={16} className="gd-petals" />
          <TopBar links={[['gd-couple', 'Couple'], ['gd-events', 'Events'], ['gd-gallery', 'Gallery'], ['gd-rsvp', 'RSVP']]} />

          <header className="gd-hero">
            <img className="gd-bg" src={samplePhoto(t.photo)} alt="" />
            <div className="gd-shade" />
            <svg className="gd-orn gd-orn-l" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden><path d="M4 4H20M4 4V20M4 4Q24 8 32 24 40 32 56 32" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" /><circle cx="20" cy="4" r="1.2" fill="currentColor" /><circle cx="4" cy="20" r="1.2" fill="currentColor" /></svg>
            <svg className="gd-orn gd-orn-r" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden><path d="M4 4H20M4 4V20M4 4Q24 8 32 24 40 32 56 32" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" /><circle cx="20" cy="4" r="1.2" fill="currentColor" /><circle cx="4" cy="20" r="1.2" fill="currentColor" /></svg>
            <div className="gd-hero-in">
              <p className="gd-kicker">Together with their families</p>
              <h1 className="gd-names"><span>{invite.groom.first}</span><em>&amp;</em><span>{invite.bride.first}</span></h1>
              <p className="gd-star" aria-hidden><i /><svg width="12" height="12" viewBox="0 0 14 14"><path d="M7 1L8 6 13 7 8 8 7 13 6 8 1 7 6 6z" fill="currentColor" /></svg><i /></p>
              <p className="gd-sub">{sub}</p>
              <p className="gd-date">{longDate(ev.start)}</p>
            </div>
            <span className="gd-down" aria-hidden>⌄</span>
          </header>

          <section className="gd-sec"><Reveal>
            <p className="gd-sectitle">{t.welcome}</p>
            <Countdown to={ev.start} className="gd-cd" />
            <Divider className="gd-d" />
          </Reveal></section>

          <section id="gd-couple" className="gd-sec">
            <Reveal><p className="gd-sectitle">The happy couple</p><h2>Groom &amp; Bride</h2><p className="gd-quote">{invite.inviteLine}</p></Reveal>
            <div className="gd-people">
              {people.map(({ p, k, role }, i) => (
                <Reveal key={k} delay={i * 0.12} className="gd-person">
                  {t.couple === 'arch' ? (
                    <div className="gd-archcard"><Paisley /><Paisley flip /><Paisley vflip /><Paisley flip vflip />
                      <div className="gd-arch"><img src={samplePortrait(k, i)} alt={p.full} /></div></div>
                  ) : (
                    <div className="gd-edit"><img src={samplePortrait(k, 2 - i)} alt={p.full} /><span>{role}</span></div>
                  )}
                  {t.couple === 'arch' && <p className="gd-role">{role}</p>}
                  <h3 className="gd-foil">{p.first}</h3>
                  <p className="gd-parents">{p.full}<br />{p.parents}</p>
                  <p className="gd-home">{p.home}</p>
                </Reveal>
              ))}
            </div>
            <Divider className="gd-d" />
          </section>

          <section id="gd-events" className="gd-sec">
            <Reveal><p className="gd-sectitle">Join us for</p></Reveal>
            {invite.events.map((e) => (
              <Reveal key={e.id} className="gd-event">
                <h2>{e.title}</h2>
                <p className="gd-sectitle">{weekday(e.start)}</p>
                <p className="gd-day"><b>{day(e.start)}</b><span>{month(e.start)} {e.start.slice(0, 4)}</span></p>
                <p className="gd-time">{time(e.start)} – {time(e.end)}</p>
                <p className="gd-venue"><b>{e.venue}</b><br />{e.address}</p>
                <Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>

          <section id="gd-gallery" className="gd-sec"><Reveal><p className="gd-sectitle">Moments</p><h2>Gallery</h2></Reveal><Gallery photos={invite.photos} className="gd-gal" /></section>

          <footer id="gd-rsvp" className="gd-sec gd-foot">
            <Reveal><p className="gd-sectitle">Will you join us?</p><h2>{couple}</h2><p className="gd-quote">{invite.closing}</p><Dress invite={invite} className="gd-dress" /><Rsvp invite={invite} className="gd-rsvpbtn" /></Reveal>
          </footer>

          <div className="gd-fab-wrap"><a className="gd-fab" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ev.venue} ${ev.address}`)}`} target="_blank" rel="noreferrer" aria-label="Open venue in maps">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
          </a></div>
        </main>
      </Gate>
    </div>
  )
}
