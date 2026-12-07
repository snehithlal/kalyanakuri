import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { samples } from '../data/samples'
import type { Scope, Tradition } from '../data/types'
import { designs } from '../designs/registry'
import { traditionName, type Tryout } from '../lib/demo'
import { applyScope, scopeName, words } from '../lib/scope'
import { Brand } from './Dashboard'
import './dashboard.css'

const empty = { g: '', b: '', d: '', v: '' }
// What the visitor typed follows them from design to design.
let remembered = { ...empty }
const W = 390, H = 780

export function DemoPage({ id }: { id: string }) {
  const index = designs.findIndex((d) => d.id === id)
  const design = designs[index]
  const prev = designs[(index - 1 + designs.length) % designs.length], next = designs[(index + 1) % designs.length]
  const [t, setT] = useState<Tradition>(design.suits[0])
  const [sc, setSc] = useState<Scope>(design.scope ?? 'both')
  const [form, setForm] = useState(remembered)
  const [applied, setApplied] = useState(remembered)
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState('')
  const stage = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => { setT(design.suits[0]); setSc(design.scope ?? 'both'); setCopied(''); window.scrollTo(0, 0) }, [design])
  useLayoutEffect(() => {
    const fit = () => {
      const width = stage.current!.clientWidth
      const room = window.innerWidth > 900 ? window.innerHeight - 130 : window.innerHeight - 90
      setScale(Math.min(1, width / (W + 24), Math.max(480, room) / (H + 24)))
    }
    fit(); window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit)
  }, [])

  const current = design.suits.includes(t) ? t : design.suits[0]
  const query = new URLSearchParams(Object.entries({ t: current, s: sc, ...applied } satisfies Tryout).filter(([, v]) => v)).toString()
  const src = `#/preview/${design.id}?${query}`
  const submit = (e: FormEvent) => { e.preventDefault(); remembered = form; setApplied(form); setRun((r) => r + 1) }
  const reset = () => { remembered = empty; setForm(empty); setApplied(empty); setRun((r) => r + 1) }
  const copy = async () => {
    const url = `${location.origin}${location.pathname}${src}`
    try { await navigator.clipboard.writeText(url); setCopied('Link copied') } catch { setCopied(url) }
  }
  const sample = applyScope(samples[current], sc)
  const field = (k: keyof typeof empty, label: string, placeholder: string, type = 'text') => (
    <label>{label}<input type={type} value={form[k]} placeholder={placeholder} maxLength={60} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></label>
  )

  return (
    <div className="kk kk-demo">
      <div className="kk-bar">
        <Brand />
        <nav>
          <a className="kk-btn ghost small" href="#/">All designs</a>
          <a className="kk-btn ghost small" href={`#/demo/${prev.id}`} aria-label={`Previous design: ${prev.name}`}>Previous</a>
          <a className="kk-btn ghost small" href={`#/demo/${next.id}`} aria-label={`Next design: ${next.name}`}>Next</a>
        </nav>
      </div>
      <div className="kk-demogrid">
        <div className="kk-info">
          <h1>{design.name}</h1>
          <dl>
            <dt>Opening</dt><dd>{design.opening}</dd>
            <dt>Inside</dt><dd>{design.layout}</dd>
            <dt>Suits</dt><dd>{design.bestFor}</dd>
          </dl>
          <div className="kk-cta">
            <button className="kk-btn" onClick={() => setRun((r) => r + 1)}>Replay opening</button>
            <a className="kk-btn ghost" href={src} target="_blank" rel="noreferrer">Open full screen</a>
            <button className="kk-btn ghost" onClick={copy}>Copy link</button>
          </div>
          <p className="kk-copied" aria-live="polite">{copied}</p>
        </div>

        <div className="kk-stage" ref={stage}>
          <div style={{ width: (W + 24) * scale, height: (H + 24) * scale }}>
            <div className="kk-phone" style={{ transform: `scale(${scale})` }}>
              {/* The extra ?frame keeps browsers from treating this as a page framing itself. */}
              <iframe key={`${design.id}-${run}-${query}`} src={`?frame=1${src}`} title={`${design.name} demo`} width={W} height={H} />
            </div>
          </div>
        </div>

        <form className="kk-try" onSubmit={submit}>
          <h2>Try it with your details</h2>
          {design.suits.length > 1 ? (
            <label>Wedding type
              <select value={current} onChange={(e) => setT(e.target.value as Tradition)}>{design.suits.map((s) => <option key={s} value={s}>{traditionName[s]}</option>)}</select>
            </label>
          ) : <p className="kk-note">This design is written for a {traditionName[current]} wedding.</p>}
          <label>Invited to
            <select value={sc} onChange={(e) => setSc(e.target.value as Scope)}>{(['both', 'wedding', 'reception'] as Scope[]).map((s) => <option key={s} value={s}>{scopeName[s]}</option>)}</select>
          </label>
          {field('g', 'Groom’s name', samples[current].groom.full)}
          {field('b', 'Bride’s name', samples[current].bride.full)}
          {field('d', words(sample).dateWord, '', 'date')}
          {field('v', 'Venue', sample.events[sample.main].venue.replace(' (sample venue)', ''))}
          <div className="kk-cta">
            <button className="kk-btn" type="submit">Update preview</button>
            <button className="kk-btn ghost" type="button" onClick={reset}>Reset</button>
          </div>
          <p className="kk-note">Nothing you type is uploaded or saved. It only changes this preview. “Invited to” shows what a guest on that list would see; copy the link to share that version.</p>
        </form>
      </div>
    </div>
  )
}
