import { Couple } from '../art/Couple'
import { Lamp } from '../art/motifs'
import { day, longDate, month, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gate, Reveal, Rsvp, attireOf, coupleOf, mainEvent } from '../shared'
import type { DesignProps } from './types'
import './temple-doors.css'

const Bell = () => <svg className="td-bell" width="38" height="90" viewBox="0 0 38 90" aria-hidden><path d="M19 0v42" stroke="#c99a37" strokeWidth="3" /><path d="M19 40c-11 0-11 14-13 28l-4 7h34l-4-7c-2-14-2-28-13-28z" fill="#d5a73f" /><circle cx="19" cy="81" r="5" fill="#a87c23" /></svg>

function Door({ side }: { side: 'l' | 'r' }) {
  return <div className={`td-door ${side}`}>{[0, 1, 2, 3].map((i) => <div className="td-panel" key={i}><i /></div>)}<b className="td-knob" /></div>
}

export default function TempleDoors({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="td">
      <Gate duration={2300} className="td-gate" cover={({ opening }) => (
        <>
          <div className="td-glow" />
          <Door side="l" /><Door side="r" />
          <div className="td-bells"><Bell /><Bell /><Bell /><Bell /></div>
          <div className="td-plaque" style={{ opacity: opening ? 0 : 1 }}><p>{invite.native}</p><h2>{couple}</h2><p className="gate-hint">Tap to open the doors</p></div>
        </>
      )}>
        <main className="inv td-inv">
          <header className="td-panelbox td-hero">
            <div className="td-lamps"><Lamp size={86} /><p className="td-ml">{invite.native}</p><Lamp size={86} /></div>
            <div className="td-sun"><Couple attire={attireOf(invite)} width={200} /></div>
            <h1>{invite.groom.first}</h1><p className="td-amp">&</p><h1>{invite.bride.first}</h1>
            <p className="td-line">{invite.inviteLine}</p>
            <p className="td-date">{longDate(ev.start)}<br />{ev.title} at {time(ev.start)}</p>
          </header>
          <section className="td-count"><Reveal><Countdown to={ev.start} className="td-cd" /></Reveal></section>
          <section>
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="td-panelbox td-person"><h2>{p.full}</h2><p>{p.parents}</p><p><em>{p.home}</em></p></Reveal>)}
          </section>
          <section className="td-red">
            <Reveal><h2>Auspicious Events</h2></Reveal>
            {invite.events.map((e, i) => (
              <Reveal key={e.id} className={`td-panelbox td-event k${i % 3}`}>
                <div className="td-disc"><b>{day(e.start)}</b><span>{month(e.start)}</span></div>
                <h3>{e.title}</h3><p>{timeRange(e)}</p><p><b>{e.venue}</b><br />{e.address}</p><Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <section>
            <Reveal><h2>Our Katha</h2><p className="td-hintline">Swipe the panels →</p></Reveal>
            <div className="td-strip">{invite.story.map((s, i) => <article key={i} className="td-panelbox"><img src={invite.photos[i % invite.photos.length]} alt="" /><p className="td-when">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></article>)}</div>
          </section>
          <section className="td-red"><Reveal><Dress invite={invite} /><p className="td-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
