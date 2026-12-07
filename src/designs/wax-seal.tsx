import { useState } from 'react'
import { Couple } from '../art/Couple'
import { Flourish } from '../art/motifs'
import { day, longDate, monthShort, timeRange, weekday } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Particles, Reveal, Rsvp, attireOf, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './wax-seal.css'

const ways = { maroon: '#6e1f2b', olive: '#4d5b33', emerald: '#0d4a41' }

export default function WaxSeal({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const [way, setWay] = useState<keyof typeof ways>(() => {
    const c = new URLSearchParams(location.hash.split('?')[1]).get('c')
    return c && c in ways ? (c as keyof typeof ways) : 'maroon'
  })
  return (
    <div className="ws" style={{ ['--main' as string]: ways[way] }}>
      <Gate duration={2200} className="ws-gate" cover={({ opening }) => (
        <div className="ws-env">
          <div className="ws-card"><span>{couple}</span></div>
          <div className="ws-pocket" /><div className="ws-flap" />
          <div className="ws-seal">{invite.groom.first[0]}{invite.bride.first[0]}</div>
          {!opening && <p className="gate-hint ws-hint">Tap the seal</p>}
        </div>
      )}>
        <main className="inv ws-inv">
          <Particles count={18} className="ws-petals" />
          <header className="ws-hero">
            <p className="ws-native">{invite.native}</p>
            <p className="ws-kicker">{invite.blessing}</p>
            <div className="ws-arch"><img src={invite.photos[3 % invite.photos.length]} alt={couple} /></div>
            <h1>{invite.groom.first}<em>&</em>{invite.bride.first}</h1>
            <p>{invite.inviteLine}</p>
            <div className="ws-daterow"><span>{weekday(ev.start)}</span><b>{day(ev.start)}</b><span>{monthShort(ev.start)} {ev.start.slice(0, 4)}</span></div>
            <Countdown to={ev.start} className="ws-cd" />
            <div className="ws-ways" role="group" aria-label="Colour">{(Object.keys(ways) as (keyof typeof ways)[]).map((w) => <button key={w} aria-label={w} aria-pressed={w === way} style={{ background: ways[w] }} onClick={() => setWay(w)} />)}</div>
          </header>
          <section>
            <Reveal><h2>The Couple</h2><Flourish color="#b8923f" /></Reveal>
            <Reveal><Couple attire={attireOf(invite)} width={200} /></Reveal>
            <div className="ws-pair">
              {[invite.groom, invite.bride].map((p) => (
                <Reveal key={p.first} className="ws-person"><h3>{p.full}</h3><p>{p.parents}</p><p className="ws-home">{p.home}</p></Reveal>
              ))}
            </div>
          </section>
          <section className="ws-band">
            <Reveal><h2>{words(invite).eventsHeading}</h2><Flourish color="#e8cf8e" /></Reveal>
            {invite.events.map((e) => (
              <Reveal key={e.id} className="ws-event">
                <h3>{e.title}</h3><p className="ws-kicker">{longDate(e.start)}</p><p className="ws-time">{timeRange(e)}</p><p><b>{e.venue}</b><br />{e.address}</p>
                <Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <section><Reveal><h2>Moments</h2><Flourish color="#b8923f" /></Reveal><Gallery photos={invite.photos} className="ws-gal" /></section>
          <footer className="ws-band ws-foot">
            <Reveal><Dress invite={invite} /><Flourish color="#e8cf8e" /><p>{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal>
          </footer>
        </main>
      </Gate>
    </div>
  )
}
