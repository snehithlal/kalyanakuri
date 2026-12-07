import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Houseboat, Palm } from '../art/motifs'
import { day, longDate, monthShort, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import type { Invite } from '../data/types'
import type { DesignProps } from './types'
import './backwater.css'

function Scene() {
  return (
    <svg className="bw-scene" viewBox="0 0 540 300" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <circle cx="400" cy="80" r="46" fill="#ffe2ad" />
      <path d="M0 190q90-50 190-18t180-20 170 10v60H0z" fill="#5f8f86" opacity=".7" />
      <path d="M0 210q140-24 280-4t260-6v100H0z" fill="#1f5a55" />
      <g transform="translate(0 218)"><Palm x={40} h={120} color="#12332f" /><Palm x={88} h={86} color="#12332f" /><Palm x={470} h={140} color="#12332f" /><Palm x={515} h={96} color="#12332f" /></g>
      <rect y="214" width="540" height="86" fill="#2f7a78" />
      {[232, 250, 270, 288].map((y, i) => <path key={y} className="bw-ripple" style={{ animationDelay: `${i * -0.8}s` }} d={`M${60 + i * 40} ${y}h70M${300 - i * 22} ${y + 6}h110`} stroke="#d9f2ea" strokeOpacity=".5" strokeWidth="2" />)}
    </svg>
  )
}

function River({ invite }: { invite: Invite }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 55%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 20 })
  const n = invite.story.length
  // The boat follows the same sine curve the river is drawn with.
  const wave = (t: number) => 50 + Math.sin(t * Math.PI * n) * 24
  const top = useTransform(p, (t) => `${t * 100}%`)
  const left = useTransform(p, (t) => `${wave(t)}%`)
  const tilt = useTransform(p, (t) => Math.cos(t * Math.PI * n) * 9)
  const d = Array.from({ length: 81 }, (_, i) => `${i ? 'L' : 'M'}${wave(i / 80)} ${(i / 80) * 1000}`).join('')
  return (
    <div className="bw-river" ref={ref} style={{ height: n * 250 }}>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden>
        <path d={d} className="bw-water" /><path d={d} className="bw-wake" />
      </svg>
      <motion.div className="bw-boat" style={{ top, left }}><motion.div style={{ rotate: tilt }}><Houseboat width={104} /></motion.div></motion.div>
      {invite.story.map((s, i) => {
        const bankLeft = wave((i + 0.5) / n) > 50
        return (
          <div key={i} className={`bw-mile ${bankLeft ? 'l' : 'r'}`} style={{ top: `${((i + 0.5) / n) * 100}%` }}>
            <Reveal x={bankLeft ? -30 : 30} y={0}><span>{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></Reveal>
          </div>
        )
      })}
    </div>
  )
}

export default function Backwater({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="bw">
      <Gate duration={2200} className="bw-gate" cover={({ opening }) => (
        <>
          <Scene />
          <div className="bw-mist a" /><div className="bw-mist b" /><div className="bw-mist c" />
          <div className="bw-gatetext" style={{ opacity: opening ? 0 : 1 }}><p>A journey begins</p><h2>{couple}</h2><p className="gate-hint">Tap to clear the mist</p></div>
        </>
      )}>
        <main className="inv bw-inv">
          <header className="bw-hero">
            <p className="bw-small">{invite.blessing}</p>
            <h1>{invite.groom.first} <em>&</em> {invite.bride.first}</h1>
            <p className="bw-line">{invite.inviteLine}</p>
            <p className="bw-date">{longDate(ev.start)}</p><p>{time(ev.start)} · {ev.venue}</p>
            <div className="bw-sail"><Houseboat width={150} /></div>
            <Scene />
          </header>
          <section className="bw-deep">
            <Countdown to={ev.start} className="bw-cd" />
            {[invite.groom, invite.bride].map((p) => <Reveal key={p.first} className="bw-person"><h2>{p.full}</h2><p>{p.parents}</p><p className="bw-small">{p.home}</p></Reveal>)}
          </section>
          <section className="bw-journey"><Reveal><p className="bw-small">Scroll to row along</p><h2>Our journey here</h2></Reveal><River invite={invite} /></section>
          <section className="bw-sand">
            <Reveal><p className="bw-small">Where we dock</p><h2>The stops ahead</h2></Reveal>
            {invite.events.map((e) => (
              <Reveal key={e.id} className="bw-jetty">
                <div className="bw-cal"><b>{day(e.start)}</b><span>{monthShort(e.start)}</span></div>
                <div><h3>{e.title}</h3><p>{timeRange(e)}</p><p>{e.venue}, {e.address}</p></div>
                <Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <section className="bw-deep"><Gallery photos={invite.photos} className="bw-gal" /></section>
          <section className="bw-sand"><Reveal><Dress invite={invite} /><p className="bw-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
