import { useEffect, useState } from 'react'
import type { Tradition } from '../data/types'
import { designs, type Design } from '../designs/registry'
import { traditionName } from '../lib/demo'
import './dashboard.css'

const filters: ('all' | Tradition)[] = ['all', 'hindu', 'muslim', 'christian', 'modern']
let savedFilter: (typeof filters)[number] = 'all'
let savedScroll = 0

export const thumb = (id: string, kind: 'open' | 'cover') => `./thumbs/${id}-${kind}.jpg`

export function Brand() {
  return <a className="kk-brand" href="#/"><span lang="ml">കല്യാണക്കുറി</span><b>Kalyanakuri</b></a>
}

const rank = (d: Design, t: Tradition) => (d.suits.length === 1 ? 2 : d.suits[0] === t ? 1 : 0)

export function Dashboard() {
  const [filter, setFilter] = useState(savedFilter)
  const [find, setFind] = useState('')
  useEffect(() => { window.scrollTo(0, savedScroll); const f = () => { savedScroll = window.scrollY }; window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  const pick = (f: typeof filter) => { savedFilter = f; setFilter(f) }
  const words = find.trim().toLowerCase()
  // Designs built for one tradition lead its list, then the ones that default to it.
  const shown = designs
    .filter((d) => (filter === 'all' || d.suits.includes(filter)) && (!words || `${d.name} ${d.opening} ${d.layout} ${d.bestFor}`.toLowerCase().includes(words)))
    .sort((a, b) => (filter === 'all' ? 0 : rank(b, filter) - rank(a, filter)))

  return (
    <div className="kk">
      <header className="kk-hero">
        <Brand />
        <div className="kk-herogrid">
          <div>
            <h1>Choose how your invitation opens</h1>
            <p>{designs.length} wedding invitation designs, made mostly with Kerala weddings in mind. Open any one, play with it like a guest would, and try your own names on it.</p>
            <div className="kk-cta">
              <button className="kk-btn" onClick={() => document.getElementById('designs')?.scrollIntoView({ behavior: 'smooth' })}>Browse designs</button>
              <a className="kk-btn ghost" href={`#/demo/${designs[0].id}`}>Start with {designs[0].name}</a>
            </div>
          </div>
          <div className="kk-fan">
            {['kasavu', 'curtain-stage', 'malabar-nikah'].map((id) => {
              const d = designs.find((x) => x.id === id)!
              return <a key={id} href={`#/demo/${id}`} aria-label={`Open the ${d.name} demo`}><img src={thumb(id, 'open')} alt="" /></a>
            })}
          </div>
        </div>
      </header>
      <div className="kk-zari" aria-hidden />

      <main id="designs" className="kk-main">
        <div className="kk-tools">
          <div className="kk-filters" role="group" aria-label="Wedding type">
            {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => pick(f)}>{f === 'all' ? 'All designs' : traditionName[f]}</button>)}
          </div>
          <input type="search" placeholder="Search: rain, book, film…" aria-label="Search designs" value={find} onChange={(e) => setFind(e.target.value)} />
        </div>
        <p className="kk-count" aria-live="polite">{shown.length} {shown.length === 1 ? 'design' : 'designs'}.<span className="kk-hoverhint"> Hover or focus a card to see its cover.</span> Every design works for a wedding only, a reception only, or both.</p>
        {shown.length === 0 && <div className="kk-empty"><p>No design matches “{find}”.</p><button className="kk-btn" onClick={() => { setFind(''); pick('all') }}>Show all designs</button></div>}
        <ul className="kk-grid">
          {shown.map((d) => (
            <li key={d.id}>
              <a href={`#/demo/${d.id}`}>
                <div className="kk-shot" style={{ background: d.tone }}>
                  <img src={thumb(d.id, 'open')} alt={`${d.name} invitation`} loading="lazy" />
                  <img className="cover" src={thumb(d.id, 'cover')} alt="" loading="lazy" />
                  <span className="kk-play">Open demo</span>
                </div>
                <h2>{d.name}</h2>
                <p>{d.opening}.</p>
                <p className="kk-for">Suits: {d.bestFor.charAt(0).toLowerCase() + d.bestFor.slice(1)}</p>
              </a>
            </li>
          ))}
        </ul>
      </main>

      <footer className="kk-foot">
        <p>Every name, venue and picture in these demos is made up. The artwork is drawn for this project.</p>
        <p>This version is for choosing a design. Saving a couple’s own invitation, customer editing and free hosting come in the next phase.</p>
      </footer>
    </div>
  )
}
