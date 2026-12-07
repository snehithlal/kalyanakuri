import { useEffect, useState } from 'react'
import { day, longDate, monthShort, time, timeRange, year } from '../lib/dates'
import { Actions, Countdown, Dress, Gallery, Gate, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './premiere.css'

function Leader({ running }: { running: boolean }) {
  const [n, setN] = useState(3)
  useEffect(() => { if (!running) return; const t = setInterval(() => setN((v) => Math.max(1, v - 1)), 900); return () => clearInterval(t) }, [running])
  return <div className={`pr-leader ${running ? 'run' : ''}`}><div className="pr-sweep" /><i /><i /><b>{running ? n : '▶'}</b></div>
}

export default function Premiere({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="pr">
      <Gate duration={2800} className="pr-gate" label="Roll the film" cover={({ opening }) => (
        <div className="pr-gatewrap"><Leader running={opening} /><p className="gate-hint">{opening ? 'Silence, please' : 'Tap to roll the film'}</p></div>
      )}>
        <main className="inv pr-inv">
          <header className="pr-poster">
            <img src={invite.photos[2 % invite.photos.length]} alt={couple} />
            <div className="pr-shade" />
            <div className="pr-titles">
              <p className="pr-small">Two families present</p>
              <h1>{invite.groom.first}<span>&</span>{invite.bride.first}</h1>
              <p className="pr-tag">{words(invite).tag}</p>
              <p className="pr-release">In venues {day(ev.start)} {monthShort(ev.start)} {year(ev.start)}</p>
              <p className="pr-billing">STARRING {invite.groom.full} · {invite.bride.full} · PRODUCED BY THEIR PARENTS · MUSIC BY THE COUSINS · CATERING IN A LEADING ROLE</p>
            </div>
          </header>
          <section><Reveal><p className="pr-small">Premiere begins in</p></Reveal><Countdown to={ev.start} className="pr-cd" /></section>
          <section>
            <Reveal><h2>The Cast</h2></Reveal>
            {[invite.groom, invite.bride].map((p, i) => <Reveal key={p.first} className="pr-cast"><p className="pr-small">{i ? 'The heroine' : 'The hero'}</p><h3>{p.full}</h3><p>{p.parents}</p><p className="pr-dim">{p.home}</p></Reveal>)}
          </section>
          <section className="pr-scenes">
            <Reveal><h2>The Story So Far</h2></Reveal>
            <div className="pr-reel">{invite.story.map((s, i) => <article key={i}><img src={invite.photos[i % invite.photos.length]} alt="" /><p className="pr-small">Scene {i + 1} · {s.when}</p><h3>{s.title}</h3><p>{s.text}</p></article>)}</div>
            <p className="pr-dim">Swipe for the next scene →</p>
          </section>
          <section>
            <Reveal><h2>Showtimes</h2></Reveal>
            {invite.events.map((e, i) => (
              <Reveal key={e.id} className="pr-ticket">
                <div className="pr-tkhead"><span>Show {i + 1}</span><span>Admit all</span></div>
                <h3>{e.title}</h3><p className="pr-time">{time(e.start)}</p><p>{longDate(e.start)}<br />{timeRange(e)}</p><p><b>{e.venue}</b><br />{e.address}</p><Actions ev={e} couple={couple} />
              </Reveal>
            ))}
          </section>
          <section><Reveal><h2>Stills</h2></Reveal><Gallery photos={invite.photos} className="pr-gal" /></section>
          <section className="pr-credits"><Reveal><p className="pr-small">Costume department</p><Dress invite={invite} /><p className="pr-tag">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} label="Book your seat" /><p className="pr-small pr-fin">Not “The End”. The beginning.</p></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
