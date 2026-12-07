import { useContext, useState } from 'react'
import { day, mapUrl, month, time, weekday, year } from '../lib/dates'
import { Actions, Countdown, Particles, Qr, Rsvp, StartOpen, coupleOf, mainEvent, rnd } from '../shared'
import { Scratch } from '../shared/Scratch'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './gold-scratch.css'

function foil(g: CanvasRenderingContext2D, w: number, h: number) {
  const grad = g.createLinearGradient(0, 0, w, h)
  ;['#8c6a1f', '#f8e39a', '#b58a2c', '#fff2bd', '#a77c22', '#e9cc72'].forEach((c, i) => grad.addColorStop(i / 5, c))
  g.fillStyle = grad; g.fillRect(0, 0, w, h)
  for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.45)' : 'rgba(90,60,10,.35)'; g.fillRect(rnd(i) * w, rnd(i + 5) * h, 1.6, 1.6) }
  g.fillStyle = '#4a3308'; g.textAlign = 'center'; g.font = '600 13px Inter, sans-serif'; g.fillText('SCRATCH HERE', w / 2, h / 2 - 4)
  g.font = '28px "Pinyon Script", cursive'; g.fillText('to find the date', w / 2, h / 2 + 30)
}

export default function GoldScratch({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  const startOpen = useContext(StartOpen)
  const [found, setFound] = useState(startOpen)
  return (
    <div className="gs">
      <main className="inv gs-inv">
        {found && !startOpen && <Particles count={60} className="gs-confetti" />}
        <div className="gs-card">
          <p className="gs-small">Save the date</p>
          <h1>{invite.groom.first}<span>&</span>{invite.bride.first}</h1>
          <p className="gs-line">{found ? words(invite).leadFirst : `${words(invite).lead}. Guess when?`}</p>
          <div className={`gs-window ${found ? 'found' : ''}`}>
            <div className="gs-date"><p className="gs-small">{weekday(ev.start)}</p><b>{day(ev.start)}</b><p className="gs-small">{month(ev.start)} {year(ev.start)}</p></div>
            <Scratch paint={foil} onDone={() => setFound(true)} threshold={0.34} className="gs-foil" />
          </div>
          {!found && <button className="gs-reveal" onClick={() => setFound(true)}>Reveal without scratching</button>}
          {found && (
            <div className="gs-more">
              <p><b>{ev.title}</b> · {time(ev.start)}<br />{ev.venue}<br /><em>{ev.address}</em></p>
              <Countdown to={ev.start} className="gs-cd" />
              <Actions ev={ev} couple={couple} />
              <div className="gs-others">{invite.events.filter((e) => e.id !== ev.id).map((e) => <p key={e.id}><span>{e.title}</span><span>{day(e.start)} {month(e.start)}, {time(e.start)}</span></p>)}</div>
              <img className="gs-photo" src={invite.photos[3 % invite.photos.length]} alt={couple} />
              <Qr text={mapUrl(ev)} size={108} fg="#2a1e06" bg="#fffaf0" />
              <p className="gs-small">Scan for directions</p>
              <p className="gs-line">{invite.closing}. A full invitation will follow.</p>
              <Rsvp invite={invite} label="Tell us you’re coming" />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
