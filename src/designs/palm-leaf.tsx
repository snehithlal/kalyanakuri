import { longDate, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import type { ReactNode } from 'react'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './palm-leaf.css'

function Leaf({ children, i = 0, className = '' }: { children: ReactNode; i?: number; className?: string }) {
  return <Reveal className="pl-slot" x={i % 2 ? 60 : -60} y={0} rotate={i % 2 ? 1.5 : -1.5}><div className={`pl-leaf ${className}`}>{children}</div></Reveal>
}

export default function PalmLeaf({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="pl">
      <Gate duration={2000} className="pl-gate" label="Untie the manuscript" cover={({ opening }) => (
        <div className="pl-bundle">
          <p className="pl-gate-ml">കല്യാണക്കുറി</p>
          <div className="pl-stack">{Array.from({ length: 7 }, (_, i) => <div key={i} className="pl-blade" style={{ ['--k' as string]: i - 3 }}>{i === 6 && <span>{couple}</span>}</div>)}<i className="pl-cord" /></div>
          <p className="gate-hint">{opening ? 'Unfolding' : 'Tap to untie the cord'}</p>
        </div>
      )}>
        <main className="inv pl-inv">
          <header className="pl-head">
            <Leaf className="pl-title"><p className="pl-ml">ശ്രീ</p><p className="pl-ml-big">{invite.native}</p></Leaf>
            <p className="pl-small">{invite.blessing}</p>
            <Leaf i={1} className="pl-names"><h1>{invite.groom.first}</h1></Leaf>
            <p className="pl-join">✦</p>
            <Leaf i={2} className="pl-names"><h1>{invite.bride.first}</h1></Leaf>
            <p className="pl-line">{invite.inviteLine}</p>
          </header>
          <section>
            <Leaf><p className="pl-small">{ev.title}</p><p className="pl-date">{longDate(ev.start)}</p><p>{time(ev.start)} · {ev.venue}</p></Leaf>
            <Countdown to={ev.start} className="pl-cd" />
          </section>
          <section>
            <Reveal><p className="pl-ml-big">കുടുംബം</p><h2>The Families</h2></Reveal>
            {[invite.groom, invite.bride].map((p, i) => <Leaf key={p.first} i={i}><h3>{p.full}</h3><p>{p.parents}</p><p className="pl-small">{p.home}</p></Leaf>)}
          </section>
          <section>
            <Reveal><p className="pl-ml-big">ചടങ്ങുകൾ</p><h2>{words(invite).reception ? 'The Reception' : 'The Ceremonies'}</h2></Reveal>
            {invite.events.map((e, i) => <Leaf key={e.id} i={i} className="pl-event"><h3>{e.title}</h3><p>{longDate(e.start)}</p><p>{timeRange(e)}</p><p><b>{e.venue}</b>, {e.address}</p><Actions ev={e} couple={couple} /></Leaf>)}
          </section>
          <section>
            <Reveal><p className="pl-ml-big">ഞങ്ങളുടെ കഥ</p><h2>Our Chronicle</h2></Reveal>
            {invite.story.map((s, i) => <Leaf key={i} i={i} className="pl-chron"><p className="pl-vert">{s.when}</p><div><h3>{s.title}</h3><p>{s.text}</p></div></Leaf>)}
          </section>
          <section><div className="pl-board"><Gallery photos={invite.photos} className="pl-gal" /></div></section>
          <section><Reveal><Dress invite={invite} /></Reveal><Leaf className="pl-title"><p className="pl-ml-big">സ്വാഗതം</p><p>{invite.closing}</p><h3>{couple}</h3></Leaf><Rsvp invite={invite} /></section>
        </main>
      </Gate>
    </div>
  )
}
