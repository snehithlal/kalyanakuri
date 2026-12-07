import { day, longDate, month, time, timeRange, weekday, year } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Particles, Reveal, Rsvp, coupleOf, mainEvent, rnd } from '../shared'
import { Scratch } from '../shared/Scratch'
import type { DesignProps } from './types'
import './monsoon.css'

function fog(g: CanvasRenderingContext2D, w: number, h: number) {
  const grad = g.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, 'rgba(196,214,210,.96)'); grad.addColorStop(1, 'rgba(137,166,160,.96)')
  g.fillStyle = grad; g.fillRect(0, 0, w, h)
  for (let i = 0; i < 420; i++) {
    g.beginPath(); g.fillStyle = `rgba(255,255,255,${0.12 + rnd(i) * 0.3})`
    g.arc(rnd(i + 1) * w, rnd(i + 2) * h, 0.6 + rnd(i + 3) * 3, 0, Math.PI * 2); g.fill()
  }
  g.textAlign = 'center'; g.fillStyle = 'rgba(28,62,52,.85)'
  g.font = "600 30px Caveat, cursive"; g.fillText('wipe the glass', w / 2, h * 0.8)
  g.font = "600 10px Inter, sans-serif"; g.fillText('RUB WITH YOUR FINGER', w / 2, h * 0.8 + 24)
}

const Leaves = () => (
  <svg className="mo-leaves" viewBox="0 0 540 130" preserveAspectRatio="none" aria-hidden>
    {Array.from({ length: 26 }, (_, i) => <path key={i} d="M0 0q34-18 74 0-40 22-74 0z" fill={['#2d6a4a', '#1f523a', '#43835b'][i % 3]} transform={`translate(${i * 22 - 30} ${60 + rnd(i) * 50}) rotate(${-80 + rnd(i + 9) * 70})`} />)}
  </svg>
)

export default function Monsoon({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="mo">
      <Gate duration={900} className="mo-gate" tapAnywhere={false} cover={({ opening, start }) => (
        <>
          <div className="mo-outside"><Particles count={60} className="mo-rain" /><p>{invite.groom.first}<br /><span>&</span><br />{invite.bride.first}</p></div>
          {!opening && <Scratch paint={fog} onDone={start} brush={32} threshold={0.35} className="mo-fog" />}
          {!opening && <button className="mo-clear" onClick={start}>Clear it for me</button>}
        </>
      )}>
        <main className="inv mo-inv">
          <Particles count={40} className="mo-rain mo-fixed" />
          <header className="mo-hero">
            <p className="mo-hand">when it rains, we celebrate</p>
            <h1>{invite.groom.first}<span>&</span>{invite.bride.first}</h1>
            <p className="mo-line">{invite.inviteLine}</p>
            <div className="mo-drop"><p className="mo-small">{weekday(ev.start)}</p><b>{day(ev.start)}</b><p className="mo-small">{month(ev.start)} {year(ev.start)}</p></div>
            <p>{ev.title} · {time(ev.start)}<br /><em>{ev.venue}</em></p>
            <Leaves />
          </header>
          <section><Reveal><h2>counting the showers</h2></Reveal><Countdown to={ev.start} className="mo-cd" /></section>
          <section>
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="mo-glass"><h3>{p.full}</h3><p>{p.parents}</p><p className="mo-small">{p.home}</p></Reveal>)}
          </section>
          <section>
            <Reveal><h2>drop by</h2></Reveal>
            {invite.events.map((e) => <Reveal key={e.id} className="mo-glass"><h3>{e.title}</h3><p>{longDate(e.start)}<br />{timeRange(e)}</p><p><b>{e.venue}</b>, {e.address}</p><Actions ev={e} couple={couple} /></Reveal>)}
            <p className="mo-hand mo-umb">carry an umbrella, just in case ☂</p>
          </section>
          <section>
            <Reveal><h2>our rainy days</h2></Reveal>
            <div className="mo-ripples">{invite.story.map((s, i) => <Reveal key={i} scale={0.8} className="mo-ring"><div><p className="mo-small">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></div></Reveal>)}</div>
          </section>
          <section><Gallery photos={invite.photos} className="mo-gal" /></section>
          <section className="mo-foot"><Reveal><Dress invite={invite} /><p className="mo-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal><Leaves /></section>
        </main>
      </Gate>
    </div>
  )
}
