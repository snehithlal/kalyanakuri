import { longDate, time } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, coupleOf, mainEvent, rnd } from '../shared'
import type { DesignProps } from './types'
import './stained-glass.css'

const glass = ['#2f5d8c', '#7a2e45', '#c79a3b', '#3f7a64', '#5b4a86', '#a8533a', '#d9c27a', '#4a86a8']

function pane(r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => `${150 + Math.cos(a) * r} ${150 + Math.sin(a) * r}`
  return `M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`
}

export function RoseWindow({ size = 300, scattered = false }: { size?: number; scattered?: boolean }) {
  const rings = [[30, 66, 8], [66, 108, 16], [108, 142, 24]]
  let k = 0
  return (
    <svg className={`sg-rose ${scattered ? 'scattered' : ''}`} width={size} height={size} viewBox="0 0 300 300" aria-hidden>
      {rings.flatMap(([a, b, n]) => Array.from({ length: n }, (_, i) => {
        const id = k++
        return <path key={id} d={pane(a, b, (i / n) * Math.PI * 2, ((i + 1) / n) * Math.PI * 2)} fill={glass[(i + n) % glass.length]}
          style={{ ['--dx' as string]: `${(rnd(id) - 0.5) * 260}px`, ['--dy' as string]: `${(rnd(id + 7) - 0.5) * 260}px`, ['--r' as string]: `${(rnd(id + 3) - 0.5) * 180}deg`, transitionDelay: `${rnd(id + 11) * 0.5}s` }} />
      }))}
      <circle cx="150" cy="150" r="30" fill="#f3e2a6" /><path d="M150 130v40M137 143h26" stroke="#6b4b1c" strokeWidth="5" />
    </svg>
  )
}

const Lily = () => (
  <svg className="sg-lily" width="130" height="70" viewBox="0 0 130 70" aria-hidden>
    <path d="M65 68Q62 40 65 26M62 56Q30 62 8 44q30-6 54 8M68 56q32 6 54-12-30-6-54 8" stroke="#6d8b6a" fill="#8faa86" />
    <path d="M65 40Q40 34 40 8q18 6 25 20Q72 14 90 8q0 26-25 32z" fill="#fff" stroke="#c9bfa8" /><path d="M65 34Q54 18 65 2q11 16 0 32z" fill="#fff" stroke="#c9bfa8" />
    <path d="M65 28l-6-12M65 28l6-12M65 28V12" stroke="#d6a531" />
  </svg>
)

const roman = ['I', 'II', 'III', 'IV', 'V']

export default function StainedGlass({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="sg">
      <Gate duration={2400} className="sg-gate" cover={({ opening }) => (
        <div className="sg-cover"><RoseWindow size={300} scattered={!opening} /><h2>{couple}</h2><p className="gate-hint">{opening ? 'Welcome' : 'Tap to let the light in'}</p></div>
      )}>
        <main className="inv sg-inv">
          <header className="sg-hero">
            <div className="sg-window"><RoseWindow size={190} /></div>
            <p className="sg-verse">“{invite.blessing.split('. Matthew')[0]}.”</p><p className="sg-small">{invite.blessing.includes('Matthew') ? 'Matthew 19:6' : ''}</p>
            <h1>{invite.groom.first}<span>&</span>{invite.bride.first}</h1>
            <p className="sg-line">{invite.inviteLine}</p>
            <p className="sg-date">{longDate(ev.start)}</p><p>{time(ev.start)} · {ev.venue}</p>
            <Lily />
          </header>
          <section>
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="sg-person"><h2>{p.full}</h2><p>{p.parents}</p><p className="sg-small">{p.home}</p></Reveal>)}
          </section>
          <section className="sg-program">
            <Reveal><p className="sg-small">Order of celebration</p><h2>The Programme</h2></Reveal>
            {invite.events.map((e, i) => (
              <Reveal key={e.id} className="sg-item">
                <p className="sg-roman">{roman[i]}</p>
                <div className="sg-leader"><h3>{e.title}</h3><i /><b>{time(e.start)}</b></div>
                <p>{longDate(e.start)}</p><p><em>{e.venue}, {e.address}</em></p><Actions ev={e} couple={couple} />
              </Reveal>
            ))}
            <Reveal><p className="sg-small sg-gap">Counting down to {ev.title}</p><Countdown to={ev.start} className="sg-cd" /></Reveal>
          </section>
          <section>
            <Reveal><h2>By His grace, our story</h2></Reveal>
            {invite.story.map((s, i) => <Reveal key={i} className="sg-story" x={i % 2 ? 30 : -30} y={0}><span style={{ background: glass[i % glass.length] }} /><p className="sg-small">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></Reveal>)}
          </section>
          <section className="sg-dark"><Gallery photos={invite.photos} className="sg-gal" /></section>
          <section><Reveal><Lily /><Dress invite={invite} /><p className="sg-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
