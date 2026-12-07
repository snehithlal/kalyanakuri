import { useEffect, useState } from 'react'
import { Couple } from '../art/Couple'
import { day, longDate, month, mapUrl, time, weekday, year } from '../lib/dates'
import { Actions, Countdown, Dress, Gate, Particles, Qr, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import type { DesignProps } from './types'
import './curtain-stage.css'

function Curtains() {
  return (<><div className="cs-curtain cs-left"><i className="cs-tie" /></div><div className="cs-curtain cs-right"><i className="cs-tie" /></div><div className="cs-valance" /></>)
}

function Carousel({ photos }: { photos: string[] }) {
  const [at, setAt] = useState(0)
  useEffect(() => { const t = setInterval(() => setAt((v) => (v + 1) % photos.length), 3200); return () => clearInterval(t) }, [photos.length])
  return (
    <div className="cs-carousel">
      {photos.map((p, i) => <img key={i} src={p} alt={`Moment ${i + 1}`} className={i === at ? 'on' : ''} />)}
      <div className="cs-dots">{photos.map((_, i) => <button key={i} aria-label={`Photo ${i + 1}`} className={i === at ? 'on' : ''} onClick={() => setAt(i)} />)}</div>
    </div>
  )
}

const captions = ['Where it all began', 'No judging, please', 'We clean up nicely', 'Somewhere windy', 'Favourite evening', 'Just us']

export default function CurtainStage({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="cs">
      <Gate duration={2100} className="cs-gate" cover={({ opening }) => (
        <>
          <Curtains />
          <div className="cs-cover" style={{ opacity: opening ? 0 : 1 }}>
            <p className="cs-kicker">You are invited</p>
            <div className="cs-mono">{invite.groom.first[0]}<span>&</span>{invite.bride.first[0]}</div>
            <p className="gate-hint">Tap to raise the curtain</p>
          </div>
        </>
      )}>
        <main className="inv cs-inv">
          <header className="cs-stage">
            <Curtains />
            <div className="cs-beam" /><Particles count={30} className="cs-dust" />
            <div className="cs-names">
              <p className="cs-kicker">Together with their families</p>
              <h1><span>{invite.groom.first}</span> <em>&</em> <span>{invite.bride.first}</span></h1>
              <p className="cs-line">{invite.inviteLine}</p>
            </div>
            <div className="cs-floor">
              <div className="cs-dancers"><Couple attire="gala" width={190} dancing /></div>
              <div className="cs-podium" />
            </div>
            <div className="cs-when">
              <p>{longDate(ev.start)} · {time(ev.start)}</p><p><em>{ev.venue}</em></p>
              <p className="cs-dressline">Dress code {invite.dress.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{c.name}</span>)}</p>
              <p className="gate-hint cs-scroll">Scroll to enter</p>
            </div>
          </header>

          <section className="cs-story">
            <Reveal><p className="cs-kicker">Our story</p><h2>How it started</h2><p className="cs-lead">Scroll down and we will take you from the very beginning to right now.</p></Reveal>
            <svg className="cs-threads" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden>
              <path className="t1" d="M6 0C6 300 6 480 6 600S30 700 50 730 65 780 50 810 35 860 50 890 65 940 50 1000" />
              <path className="t2" d="M94 0C94 300 94 480 94 600S70 700 50 730 35 780 50 810 65 860 50 890 35 940 50 1000" />
            </svg>
            <div className="cs-prints">
              {invite.photos.map((p, i) => (
                <Reveal key={i} className={`cs-print ${i % 2 ? 'r' : 'l'}`} rotate={i % 2 ? 8 : -8} y={50}>
                  <figure><img src={p} alt={captions[i % captions.length]} /><figcaption>{captions[i % captions.length]}</figcaption></figure>
                </Reveal>
              ))}
            </div>
            <Reveal><h2 className="cs-then">Then we happened</h2></Reveal>
            {invite.story.map((s, i) => (
              <Reveal key={i} className="cs-mile"><span className="cs-pill">{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></Reveal>
            ))}
          </section>

          <section className="cs-event">
            <Reveal><p className="cs-kicker">{invite.events.length > 1 ? 'The celebrations' : 'The evening'}</p><h2>{ev.title}</h2></Reveal>
            {invite.events.map((e) => (
              <Reveal key={e.id} className="cs-ticket">
                <p className="cs-tk-title">{e.title}</p>
                <p className="cs-tk-small">{weekday(e.start)}</p><p className="cs-tk-day">{day(e.start)}</p><p className="cs-tk-small">{month(e.start)} {year(e.start)}</p>
                <p className="cs-tk-time">{time(e.start)} onwards<br /><em>{e.venue}, {e.address}</em></p>
                {e.id === ev.id && <Countdown to={e.start} className="cs-cd" />}
                <Actions ev={e} couple={couple} />
              </Reveal>
            ))}
            <Reveal className="cs-qr"><p className="cs-kicker">Scan for directions</p><Qr text={mapUrl(ev)} fg="#14203d" bg="#f6ecd6" /></Reveal>
            <Reveal><p className="cs-kicker">Guest theme</p><Dress invite={invite} /></Reveal>
          </section>

          <section className="cs-end">
            <Reveal><p className="cs-lead">{invite.closing}</p><h2>{couple}</h2><p className="cs-kicker">{longDate(ev.start)}</p></Reveal>
            <Carousel photos={invite.photos} />
            <Rsvp invite={invite} />
          </section>
        </main>
      </Gate>
    </div>
  )
}
