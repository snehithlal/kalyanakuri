import { day, monthShort, longDate, timeRange, weekday } from '../lib/dates'
import { Actions, Countdown, Dress, Gate, Gallery, Particles, Reveal, Rsvp, coupleOf, mainEvent } from '../shared'
import { words } from '../lib/scope'
import type { DesignProps } from './types'
import './malabar-nikah.css'

const star = 'M20 0l6 8.500h10v10L44 24l-8 6v10H26l-6 8-6-8H4V30l-8-6 8-5.500v-10h10z'
const Star = ({ n }: { n?: string }) => <svg className="mn-star" width="52" height="52" viewBox="-6 -2 52 52" aria-hidden><path d={star} />{n && <text x="20" y="29" textAnchor="middle">{n}</text>}</svg>

export default function MalabarNikah({ invite }: DesignProps) {
  const ev = mainEvent(invite), couple = coupleOf(invite)
  return (
    <div className="mn">
      <Gate duration={1900} className="mn-gate" cover={() => (
        <>
          <div className="mn-jali l" /><div className="mn-jali r" />
          <div className="mn-medal"><p className="mn-ar mn-bism" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p><p className="mn-small">{words(invite).ceremony}</p><h2>{couple}</h2><p className="gate-hint">Tap to enter</p></div>
        </>
      )}>
        <main className="inv mn-inv">
          <header className="mn-sky">
            <Particles count={34} className="mn-stars" />
            <svg className="mn-moon" width="74" height="74" viewBox="0 0 74 74" aria-hidden><path d="M50 6a33 33 0 100 62A27 27 0 0150 6z" fill="#f2dc9b" /></svg>
            <div className="mn-arch">
              <p className="mn-ar mn-bism" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p><p className="mn-small">{invite.blessing}</p>
              <h1>{invite.groom.first}</h1><Star /><h1>{invite.bride.first}</h1>
              <p className="mn-line">{invite.inviteLine}</p>
              <p className="mn-date">{longDate(ev.start)}</p><p className="mn-small">{ev.title} · {ev.venue}</p>
            </div>
            <Countdown to={ev.start} className="mn-cd" />
          </header>
          <section className="mn-ivory">
            {[invite.groom, invite.bride].map((p, i) => <Reveal key={p.first}><h2>{p.full}</h2><p>{p.parents}</p><p className="mn-small">{p.home}</p>{i === 0 && <Star />}</Reveal>)}
            <Reveal><p className="mn-ar mn-dua">{invite.native}</p><p className="mn-small">May Allah bless you both</p></Reveal>
          </section>
          <section>
            <Reveal><h2>The Celebrations</h2></Reveal>
            <div className="mn-tiles">
              {invite.events.map((e) => (
                <Reveal key={e.id} className={`mn-tile ${e.id === ev.id ? 'main' : ''}`}>
                  <p className="mn-small">{weekday(e.start)}</p><p className="mn-day">{day(e.start)}</p><p className="mn-small">{monthShort(e.start)}</p>
                  <h3>{e.title}</h3><p>{timeRange(e)}</p><p><em>{e.venue}</em><br />{e.address}</p><Actions ev={e} couple={couple} />
                </Reveal>
              ))}
            </div>
          </section>
          <section className="mn-ivory">
            <Reveal><h2>Written for us</h2></Reveal>
            {invite.story.map((s, i) => <Reveal key={i} className="mn-chapter"><Star n={String(i + 1)} /><div><p className="mn-small">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></div></Reveal>)}
          </section>
          <section><Gallery photos={invite.photos} className="mn-gal" /></section>
          <section><Reveal><Dress invite={invite} /><Star /><p className="mn-line">{invite.closing}</p><h2>{couple}</h2><Rsvp invite={invite} /></Reveal></section>
        </main>
      </Gate>
    </div>
  )
}
