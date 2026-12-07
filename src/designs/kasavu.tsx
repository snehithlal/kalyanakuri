import { Couple } from '../art/Couple'
import { Lamp } from '../art/motifs'
import { longDate, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, attireOf, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './kasavu.css'

const ml: Record<string, string> = { eve: 'വിവാഹത്തലേന്ന്', muhurtham: 'മുഹൂർത്തം', reception: 'സ്വീകരണം' }

function Jasmine() {
  return <div className="kv-jasmine" aria-hidden>{Array.from({ length: 11 }, (_, i) => <span key={i} style={{ height: 22 + (i % 3) * 14 + (i === 5 ? 18 : 0), animationDelay: `${i * 0.17}s` }}><b /></span>)}</div>
}

export default function Kasavu({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="kv">
      <Gate duration={2600} className="kv-gate" label="Light the lamp" cover={({ opening }) => (
        <>
          <div className="kv-drape l" /><div className="kv-drape r" />
          <div className="kv-lampwrap">
            <p className="kv-ml-big">{invite.native}</p>
            <Lamp lit={opening} size={200} />
            <p className="gate-hint">{opening ? 'Welcome' : 'Tap to light the lamp'}</p>
          </div>
        </>
      )}>
        <main className="inv kv-inv">
          <div className="kv-zari" />
          <header className="kv-hero">
            <Lamp size={96} />
            <p className="kv-ml-big">{invite.native}</p>
            <p className="kv-small">{invite.blessing}</p>
            <h1>{invite.groom.first}</h1><span className="kv-and">weds</span><h1>{invite.bride.first}</h1>
            <p className="kv-line">{invite.inviteLine}</p>
            <div className="kv-muhurtham"><p className="kv-small">{ev.title}</p><p className="kv-date">{longDate(ev.start)}</p><p>{time(ev.start)} · {ev.venue}</p></div>
            <Countdown to={ev.start} className="kv-cd" />
          </header>
          <Jasmine />
          <section>
            <Reveal><Couple attire={attireOf(invite)} width={210} /></Reveal>
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="kv-person"><h2>{p.full}</h2><p>{p.parents}</p><p className="kv-small">{p.home}</p></Reveal>)}
          </section>
          <div className="kv-zari thin" />
          <section>
            <Reveal><p className="kv-ml">ചടങ്ങുകൾ</p><h2>{words(invite).reception ? 'The Reception' : 'Ceremonies'}</h2></Reveal>
            {invite.events.map((e) => (
              <Reveal key={e.id} className="kv-band">
                <p className="kv-ml">{ml[e.id] ?? e.title}</p><h3>{e.title}</h3><p className="kv-date">{longDate(e.start)}</p><p>{timeRange(e)}</p><p><b>{e.venue}</b>, {e.address}</p>
                <Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <Jasmine />
          <section>
            <Reveal><h2>Our journey</h2></Reveal>
            <ol className="kv-path">{invite.story.map((s, i) => <li key={i}><Reveal><Lamp size={44} /><p className="kv-small">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></Reveal></li>)}</ol>
          </section>
          <section><Gallery photos={invite.photos} className="kv-gal" /></section>
          <section><Reveal><Dress invite={invite} /><p className="kv-ml-big kv-gap">സ്വാഗതം</p><p className="kv-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
          <div className="kv-zari" />
        </main>
      </Gate>
    </div>
  )
}
