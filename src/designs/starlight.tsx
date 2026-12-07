import { useContext, useEffect, useRef } from 'react'
import { dotDate, longDate, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Particles, Reveal, Rsvp, StartOpen, coupleOf, mainEvent, rnd } from '../shared'
import type { DesignProps } from './types'
import './starlight.css'

/** Samples the initials as points, then lets scattered stars drift into them and link up. */
function Constellation({ text, join, height = 240 }: { text: string; join: boolean; height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const joinRef = useRef(join)
  joinRef.current = join
  const still = useContext(StartOpen)
  useEffect(() => {
    const c = ref.current!, w = c.offsetWidth, h = height, d = Math.min(2, window.devicePixelRatio || 1)
    c.width = w * d; c.height = h * d
    const g = c.getContext('2d')!; g.scale(d, d)
    let raf = 0, k = still ? 1 : 0, stop = false
    const run = () => {
      if (stop) return
      const o = document.createElement('canvas'); o.width = w; o.height = h
      const og = o.getContext('2d', { willReadFrequently: true })!
      og.font = `400 ${Math.min(h * 0.72, w * 0.34)}px "Great Vibes", cursive`; og.textAlign = 'center'; og.textBaseline = 'middle'
      og.fillText(text, w / 2, h / 2)
      const px = og.getImageData(0, 0, w, h).data, pts: [number, number][] = []
      for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) if (px[(y * w + x) * 4 + 3] > 120 && pts.every(([a, b]) => (a - x) ** 2 + (b - y) ** 2 > 90)) pts.push([x, y])
      const links: [number, number][] = []
      pts.forEach(([x, y], i) => pts.map(([a, b], j) => [(a - x) ** 2 + (b - y) ** 2, j]).filter(([q, j]) => j > i && q < 260).slice(0, 2).forEach(([, j]) => links.push([i, j])))
      const draw = (t: number) => {
        k = Math.min(1, k + (joinRef.current ? 0.012 : 0))
        const e = k * k * (3 - 2 * k)
        g.clearRect(0, 0, w, h)
        const at = pts.map(([x, y], i) => [rnd(i) * w + (x - rnd(i) * w) * e + Math.sin(t / 900 + i) * (1 - e) * 5, rnd(i + 500) * h + (y - rnd(i + 500) * h) * e + Math.cos(t / 1100 + i) * (1 - e) * 5])
        if (e > 0.7) { g.strokeStyle = `rgba(190,210,255,${(e - 0.7) * 2})`; g.lineWidth = 0.8; g.beginPath(); links.forEach(([a, b]) => { g.moveTo(at[a][0], at[a][1]); g.lineTo(at[b][0], at[b][1]) }); g.stroke() }
        at.forEach(([x, y], i) => { g.fillStyle = `rgba(255,244,214,${0.65 + Math.sin(t / 400 + i * 7) * 0.35})`; g.beginPath(); g.arc(x, y, 1 + rnd(i + 9) * 1.4, 0, 7); g.fill() })
        raf = requestAnimationFrame(draw)
      }
      raf = requestAnimationFrame(draw)
    }
    document.fonts.load('64px "Great Vibes"').then(run, run)
    return () => { stop = true; cancelAnimationFrame(raf) }
  }, [text, height, still])
  return <canvas ref={ref} className="sl-canvas" style={{ height }} aria-label={`Stars forming ${text}`} />
}

export default function Starlight({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const initials = `${invite.groom.first[0]} & ${invite.bride.first[0]}`
  const pts = invite.story.map((_, i) => [i % 2 ? 76 : 24, 60 + i * 170] as const)
  return (
    <div className="sl">
      <Gate duration={3200} className="sl-gate" label="Join the stars" cover={({ opening }) => (
        <div className="sl-gatewrap"><Constellation text={initials} join={opening} height={300} /><p className="gate-hint">{opening ? 'Written in the stars' : 'Tap to join the stars'}</p></div>
      )}>
        <main className="inv sl-inv">
          <Particles count={90} className="sl-field" />
          <header>
            <Constellation text={initials} join />
            <p className="sl-small">{invite.blessing}</p>
            <h1>{invite.groom.first} <span>✦</span> {invite.bride.first}</h1>
            <p className="sl-line">{invite.inviteLine}</p>
          </header>
          <section>
            <Reveal scale={0.85}>
              <div className="sl-chart"><i /><i /><i /><div><p className="sl-small">{ev.title}</p><p className="sl-date">{dotDate(ev.start)}</p><p>{time(ev.start)}</p><p className="sl-small">{ev.venue}</p></div></div>
            </Reveal>
            <Countdown to={ev.start} className="sl-cd" />
          </section>
          <section>
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="sl-star"><h2>{p.full}</h2><p>{p.parents}</p><p className="sl-small">{p.home}</p></Reveal>)}
          </section>
          <section>
            <Reveal><p className="sl-small">Our constellation</p><h2>Point by point</h2></Reveal>
            <div className="sl-path" style={{ height: invite.story.length * 170 }}>
              <svg viewBox={`0 0 100 ${invite.story.length * 170}`} preserveAspectRatio="none" aria-hidden><polyline points={pts.map((p) => p.join(',')).join(' ')} /></svg>
              {invite.story.map((s, i) => (
                <div key={i} className={`sl-node ${i % 2 ? 'r' : 'l'}`} style={{ top: pts[i][1] }}>
                  <b style={{ left: `${pts[i][0]}%` }} />
                  <Reveal className="sl-text"><p className="sl-small">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></Reveal>
                </div>
              ))}
            </div>
          </section>
          <section>
            <Reveal><h2>Under the same sky</h2></Reveal>
            {invite.events.map((e) => <Reveal key={e.id} className="sl-card"><h3>{e.title}</h3><p>{longDate(e.start)}<br />{timeRange(e)}</p><p><b>{e.venue}</b><br />{e.address}</p><Actions ev={e} couple={couple} /></Reveal>)}
          </section>
          <section><Gallery photos={invite.photos} className="sl-gal" /></section>
          <section><Reveal><Dress invite={invite} /><p className="sl-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
