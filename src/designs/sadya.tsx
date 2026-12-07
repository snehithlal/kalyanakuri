import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { longDate, mapUrl, time, timeRange } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Qr, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './sadya.css'

const dishes = [
  { key: 'date', name: 'Pappadam', label: 'The date', x: 18, y: 62, s: 92 },
  { key: 'couple', name: 'Matta rice', label: 'The couple', x: 50, y: 76, s: 132 },
  { key: 'events', name: 'Sambar', label: 'Events', x: 82, y: 62, s: 80 },
  { key: 'story', name: 'Payasam', label: 'Our story', x: 82, y: 24, s: 76 },
  { key: 'photos', name: 'Banana chips', label: 'Photos', x: 18, y: 24, s: 76 },
  { key: 'dress', name: 'Avial', label: 'Dress code', x: 39, y: 38, s: 66 },
  { key: 'map', name: 'Inji puli', label: 'Find us', x: 62, y: 38, s: 62 },
] as const
type Key = (typeof dishes)[number]['key']

function Food({ k }: { k: Key }) {
  const dots = (n: number, r: number, fill: string, spread = 30) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, d = Math.sqrt(i / n) * spread; return <ellipse key={i} cx={50 + Math.cos(a) * d} cy={50 + Math.sin(a) * d} rx={r} ry={r * 0.6} fill={fill} transform={`rotate(${i * 47} ${50 + Math.cos(a) * d} ${50 + Math.sin(a) * d})`} /> })
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      {k === 'date' && <><circle cx="50" cy="50" r="44" fill="#f0c65a" />{dots(26, 3.5, '#d99f35', 36)}</>}
      {k === 'couple' && <><ellipse cx="50" cy="56" rx="46" ry="34" fill="#e8d4bd" />{dots(110, 4, '#fbf1e2', 33)}{dots(24, 3, '#c78d6c', 30)}</>}
      {k === 'events' && <><circle cx="50" cy="50" r="42" fill="#c9661f" />{dots(14, 7, '#e0902e', 28)}{dots(6, 4, '#4e8a3a', 24)}</>}
      {k === 'story' && <><circle cx="50" cy="50" r="46" fill="#c99a52" /><circle cx="50" cy="50" r="37" fill="#eccf9b" />{dots(12, 4, '#a86b2d', 24)}</>}
      {k === 'photos' && dots(22, 14, '#f2cf3f', 32)}
      {k === 'dress' && <><circle cx="50" cy="50" r="36" fill="#dcd68c" />{dots(18, 9, '#9fb65a', 24)}{dots(8, 8, '#f3e6b4', 20)}</>}
      {k === 'map' && <><circle cx="50" cy="50" r="34" fill="#6e2616" />{dots(14, 5, '#9a3d1f', 22)}</>}
    </svg>
  )
}

export default function Sadya({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const [sel, setSel] = useState<Key>('date')
  const [seen, setSeen] = useState<Set<Key>>(new Set(['date']))
  const pick = (k: Key) => { setSel(k); setSeen((s) => new Set(s).add(k)); setTimeout(() => document.querySelector('.sd-panel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60) }
  const cur = dishes.find((d) => d.key === sel)!
  return (
    <div className="sd">
      <Gate duration={1900} className="sd-gate" label="Roll out the leaf" cover={({ opening }) => (
        <div className="sd-rollbox">
          <h2>{couple}</h2><p>{words(invite).feast}</p>
          <div className="sd-roll"><div className="sd-sheet" /><div className="sd-tube" /></div>
          <p className="gate-hint">{opening ? 'Serving' : 'Tap to roll out the leaf'}</p>
        </div>
      )}>
        <main className="inv sd-inv">
          <header><p className="sd-ml">സദ്യ</p><h1>{couple}</h1><p className="sd-sub">{invite.inviteLine}</p></header>
          <p className="sd-tip">Tap a dish · {seen.size} of {dishes.length} tasted</p>
          <div className="sd-leaf">
            {dishes.map((d, i) => (
              <motion.button key={d.key} className={`sd-dish ${sel === d.key ? 'on' : ''} ${seen.has(d.key) ? 'seen' : ''}`} onClick={() => pick(d.key)} aria-pressed={sel === d.key}
                style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.s / 4.4}%` }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15 + i * 0.12, type: 'spring' }}>
                <Food k={d.key} /><span>{d.label}</span>
              </motion.button>
            ))}
          </div>
          <div className="sd-panel">
            <AnimatePresence mode="wait">
              <motion.div key={sel} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
                <p className="sd-kicker">{cur.name}</p><h2>{cur.label}</h2>
                {sel === 'date' && <><p className="sd-big">{longDate(ev.start)}</p><p>{ev.title} at {time(ev.start)}, {ev.venue}</p><Countdown to={ev.start} className="sd-cd" /></>}
                {sel === 'couple' && [invite.groom, invite.bride].map((p) => <div key={p.first} className="sd-row"><h3>{p.full}</h3><p>{p.parents}<br />{p.home}</p></div>)}
                {sel === 'events' && invite.events.map((e) => <div key={e.id} className="sd-row"><h3>{e.title}</h3><p>{longDate(e.start)} · {timeRange(e)}<br />{e.venue}, {e.address}</p><Actions ev={e} couple={couple} /></div>)}
                {sel === 'story' && invite.story.map((s, i) => <div key={i} className="sd-row"><h3>{s.when} · {s.title}</h3><p>{s.text}</p></div>)}
                {sel === 'photos' && <Gallery photos={invite.photos} className="sd-gal" />}
                {sel === 'dress' && <Dress invite={invite} />}
                {sel === 'map' && <><p>{ev.venue}<br />{ev.address}</p><Qr text={mapUrl(ev)} fg="#173a1f" /><Actions ev={ev} couple={couple} /></>}
              </motion.div>
            </AnimatePresence>
          </div>
          <footer><p>{invite.closing}</p><p className="sd-ml">എല്ലാവർക്കും സ്വാഗതം</p><Rsvp invite={invite} label="Save me a seat" /></footer>
        </main>
      </Gate>
    </div>
  )
}
