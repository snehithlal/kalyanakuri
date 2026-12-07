import { longDate, mapUrl, monthShort, day, time, timeRange, year } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Qr, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import type { DesignProps } from './types'
import './editorial.css'

const Head = ({ n, title }: { n: string; title: string }) => <Reveal y={10}><div className="ed-head"><span>No. {n}</span><h2>{title}</h2></div></Reveal>

export default function Editorial({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="ed">
      <Gate duration={900} className="ed-gate" cover={() => (
        <div className="ed-cover"><p className="ed-a">{invite.groom.first}</p><p className="ed-b">&</p><p className="ed-c">{invite.bride.first}</p><p className="gate-hint">Enter</p></div>
      )}>
        <main className="inv ed-inv">
          <header>
            <div className="ed-top"><span>{day(ev.start)} {monthShort(ev.start)}</span><span>{year(ev.start)}</span></div>
            <h1>{invite.groom.first}<br /><em>& {invite.bride.first}</em></h1>
            <img className="ed-bleed" src={invite.photos[3 % invite.photos.length]} alt={couple} />
            <p className="ed-intro">{invite.blessing}. {invite.inviteLine}.</p>
          </header>
          <section>
            <Head n="01" title="Two people" />
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} y={10} className="ed-person"><h3>{p.full}</h3><p>{p.parents}<br />{p.home}</p></Reveal>)}
          </section>
          <section>
            <Head n="02" title="The day" />
            <p className="ed-pull">{longDate(ev.start)}, {time(ev.start)}</p>
            <Countdown to={ev.start} className="ed-cd" />
            {invite.events.map((e) => <Reveal key={e.id} y={10} className="ed-event"><h3>{e.title}</h3><p>{longDate(e.start)}<br />{timeRange(e)}<br />{e.venue}, {e.address}</p><Actions ev={e} couple={couple} /></Reveal>)}
          </section>
          <section>
            <Head n="03" title="Until now" />
            {invite.story.map((s, i) => (
              <Reveal key={i} y={14} className={`ed-spread ${i % 2 ? 'r' : ''}`}><img src={invite.photos[i % invite.photos.length]} alt="" /><div><span>{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></div></Reveal>
            ))}
          </section>
          <section><Head n="04" title="Frames" /><Gallery photos={invite.photos} className="ed-gal" /></section>
          <section><Head n="05" title="Notes for guests" /><Dress invite={invite} /><div className="ed-qr"><Qr text={mapUrl(ev)} size={110} fg="#1b1b19" bg="#f5f3ee" /><p>{ev.venue}<br />Scan for directions</p></div></section>
          <footer><p className="ed-pull">{invite.closing}.</p><h2>{couple}</h2><Rsvp invite={invite} label="Reply" /></footer>
        </main>
      </Gate>
    </div>
  )
}
