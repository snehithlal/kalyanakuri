import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { Invite } from '../data/types'
import { dotDate, mapUrl, monthShort, day, time, weekday, longDate } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Qr, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './boarding-pass.css'

const code = (n: string) => n.slice(0, 3).toUpperCase()
const Plane = ({ size = 22 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 00-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z" /></svg>

function Pass({ invite, stub }: { invite: Invite; stub?: boolean }) {
  const ev = mainEvent(invite)
  return (
    <div className="bp-pass">
      <div className="bp-top"><span>Kalyanam Airways</span><span>{words(invite).ticketClass}</span></div>
      <div className="bp-route"><div><b>{code(invite.groom.first)}</b><small>{invite.groom.first}</small></div><i><Plane /></i><div><b>{code(invite.bride.first)}</b><small>{invite.bride.first}</small></div></div>
      <dl className="bp-grid"><div><dt>Date</dt><dd>{day(ev.start)} {monthShort(ev.start)}</dd></div><div><dt>Boarding</dt><dd>{time(ev.start)}</dd></div><div><dt>Seat</dt><dd>Family</dd></div></dl>
      {stub && <div className="bp-stub"><span>Passenger: You + family</span><div className="bp-bars" /></div>}
    </div>
  )
}

function Flight({ invite }: { invite: Invite }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] })
  const top = useTransform(useSpring(scrollYProgress, { stiffness: 80, damping: 22 }), (t) => `${t * 100}%`)
  return (
    <div className="bp-flight" ref={ref}>
      <motion.div className="bp-plane" style={{ top }}><Plane size={34} /></motion.div>
      {invite.story.map((s, i) => <Reveal key={i} className="bp-way" x={30} y={0}><span>{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></Reveal>)}
    </div>
  )
}

export default function BoardingPass({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="bp">
      <Gate duration={1600} className="bp-gate" label="Tear off the stub" cover={({ opening }) => (
        <div className="bp-gatewrap">
          <p>Your boarding pass has arrived</p>
          <Pass invite={invite} />
          <div className="bp-tear"><span>✂</span></div>
          <div className="bp-loose"><span>Admit you + family</span><div className="bp-bars" /></div>
          <p className="gate-hint">{opening ? 'Boarding now' : 'Tap to tear the stub'}</p>
        </div>
      )}>
        <main className="inv bp-inv">
          <header className="bp-sky">
            <div className="bp-cloud a" /><div className="bp-cloud b" />
            <p className="bp-small">{invite.blessing}</p>
            <h1>{invite.groom.first} <span>&</span> {invite.bride.first}</h1>
            <p>{invite.inviteLine}</p>
            <Pass invite={invite} stub />
            <p className="bp-small">Departing in</p>
            <Countdown to={ev.start} className="bp-cd" />
          </header>
          <section>
            <Reveal><p className="bp-small">Your captains</p><h2>The crew</h2></Reveal>
            {[invite.groom, invite.bride].map((p, i) => <Reveal key={p.first} className="bp-crew"><b>{i ? '1B' : '1A'}</b><div><h3>{p.full}</h3><p>{p.parents}<br />{p.home}</p></div></Reveal>)}
          </section>
          <section className="bp-map"><Reveal><p className="bp-small">Flight path so far</p><h2>How we got here</h2></Reveal><Flight invite={invite} /></section>
          <section className="bp-board">
            <Reveal><h2>Departures</h2></Reveal>
            {invite.events.map((e, i) => (
              <Reveal key={e.id} className="bp-row">
                <div className="bp-rowtop"><span className="bp-flip">{time(e.start)}</span><h3>{e.title}</h3><span className="bp-gateno">Gate A{i + 1}</span></div>
                <p>{longDate(e.start)}</p><p>{e.venue}, {e.address}</p><p className="bp-status">● On time</p><Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <section><Reveal><p className="bp-small">Window seat views</p><h2>In-flight gallery</h2></Reveal><Gallery photos={invite.photos} className="bp-gal" /></section>
          <section className="bp-sky bp-end">
            <Reveal><Dress invite={invite} /><h2>{weekday(ev.start)}, {dotDate(ev.start)}</h2><p>{invite.closing}</p><Qr text={mapUrl(ev)} fg="#0b2545" /><p className="bp-small">Scan to navigate to the venue</p><Rsvp invite={invite} label="Check in on WhatsApp" /></Reveal>
          </section>
        </main>
      </Gate>
    </div>
  )
}
