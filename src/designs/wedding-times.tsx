import { dotDate, longDate, mapUrl, time, timeRange, weekday } from '../lib/dates'
import { Actions, Countdown, Gallery, Gate, Qr, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './wedding-times.css'

export default function WeddingTimes({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="wt">
      <Gate duration={1900} className="wt-gate" label="Read the news" cover={({ opening }) => (
        <div className="wt-gatewrap">
          <div className="wt-folded"><p className="wt-mast">The {words(invite).reception ? 'Reception' : 'Wedding'} Times</p><hr /><h2>Extra!<br />Extra!</h2><p>Big news from {invite.groom.home.split(',').pop()?.trim()}</p><div className="wt-lines" /></div>
          <p className="gate-hint">{opening ? 'Hot off the press' : 'Tap for the full story'}</p>
        </div>
      )}>
        <main className="inv wt-inv">
          <header>
            <p className="wt-ear">Special {words(invite).reception ? 'reception' : 'wedding'} edition · Price: one blessing</p>
            <h1 className="wt-mast">The {words(invite).reception ? 'Reception' : 'Wedding'} Times</h1>
            <div className="wt-dateline"><span>{weekday(ev.start)}</span><span>{dotDate(ev.start)}</span><span>Late sweet edition</span></div>
            <h2 className="wt-headline">{invite.groom.first} and {invite.bride.first} {words(invite).reception ? 'throw a party!' : 'to wed!'}</h2>
            <p className="wt-deck">Families confirm the rumours; relatives already discussing the menu</p>
            <figure><img src={invite.photos[0]} alt={couple} /><figcaption>The couple, looking suspiciously pleased. Staff photographer.</figcaption></figure>
          </header>
          <section className="wt-cols">
            <p className="wt-lead">{invite.blessing}. {invite.groom.full} and {invite.bride.full} {words(invite).reception ? 'will celebrate their reception on' : 'will marry on'} {longDate(ev.start)}, at {time(ev.start)}, at {ev.venue}.</p>
            {[invite.groom, invite.bride].map((p) => <p key={p.first}><b>{p.full.toUpperCase()}.</b> {p.parents}, of {p.home}.</p>)}
            <p>“{invite.inviteLine},” the families said in a joint statement.</p>
          </section>
          <section className="wt-box"><Reveal><h3>Stop press: time remaining</h3><Countdown to={ev.start} className="wt-cd" /></Reveal></section>
          <section>
            <Reveal><h3 className="wt-rule">Public notices</h3></Reveal>
            {invite.events.map((e) => <Reveal key={e.id} className="wt-notice"><h4>{e.title}</h4><p className="wt-when">{longDate(e.start)} · {timeRange(e)}</p><p>{e.venue}, {e.address}. All are warmly requested to attend.</p><Actions ev={e} couple={couple} /></Reveal>)}
          </section>
          <section>
            <Reveal><h3 className="wt-rule">Investigative report: how it happened</h3></Reveal>
            <div className="wt-two">{invite.story.map((s, i) => <Reveal key={i} className="wt-art"><h4>{s.title}</h4><p><b>{s.when} —</b> {s.text}</p></Reveal>)}</div>
          </section>
          <section><Reveal><h3 className="wt-rule">In pictures</h3></Reveal><Gallery photos={invite.photos} className="wt-gal" /></section>
          <section className="wt-small-ads">
            <div><h4>Fashion</h4><p>{invite.dress.note}.</p><p>{invite.dress.colors.map((c) => <span key={c.name} className="wt-chip"><i style={{ background: c.hex }} />{c.name}</span>)}</p></div>
            <div><h4>Weather</h4><p className="wt-sun">☀︎</p><p>100% chance of joy, with scattered tears around the {words(invite).reception ? 'speeches' : 'main ceremony'}.</p></div>
            <div><h4>Lost?</h4><Qr text={mapUrl(ev)} size={96} fg="#191612" bg="#efe9da" /><p>Scan for directions.</p></div>
            <div><h4>Wanted</h4><p>Guests with big appetites and good dance moves. Apply within.</p></div>
          </section>
          <footer><h2 className="wt-headline">{invite.closing}</h2><p className="wt-deck">{couple}</p><Rsvp invite={invite} label="Write to the editors (RSVP)" /></footer>
        </main>
      </Gate>
    </div>
  )
}
