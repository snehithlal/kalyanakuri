import '@fontsource/amiri/400.css'
import '@fontsource/bebas-neue/400.css'
import '@fontsource/caveat/500.css'
import '@fontsource/caveat/600.css'
import '@fontsource/caveat/700.css'
import '@fontsource/cinzel/400.css'
import '@fontsource/cinzel/700.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource/great-vibes/400.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/manjari/400.css'
import '@fontsource/manjari/700.css'
import '@fontsource/marcellus/400.css'
import '@fontsource/montserrat/300.css'
import '@fontsource/montserrat/400.css'
import '@fontsource/montserrat/500.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/pinyon-script/400.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/400-italic.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/700-italic.css'
import '@fontsource/playfair-display/800.css'
import '@fontsource/playfair-display/800-italic.css'
import '@fontsource/playfair-display/900.css'
import '@fontsource/space-mono/400.css'
import '@fontsource/space-mono/700.css'
import '@fontsource/unifrakturmaguntia/400.css'
import { StrictMode, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Dashboard } from './dashboard/Dashboard'
import { DemoPage } from './dashboard/DemoPage'
import { designs } from './designs/registry'
import { coupleOf, StartOpen } from './shared'
import { demoInvite } from './lib/demo'
import './base.css'

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => { const f = () => setHash(location.hash); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?')
  const [page = '', id = ''] = path.split('/')
  return { page, id, query }
}

function Preview({ id, query }: { id: string; query: string }) {
  const design = designs.find((d) => d.id === id)!
  const q = new URLSearchParams(query)
  const invite = demoInvite(q, design.suits[0], design.scope)
  const couple = coupleOf(invite)
  useEffect(() => { document.title = `${couple} · ${design.name}` }, [couple, design.name])
  return (
    <StartOpen.Provider value={q.get('open') === '1'}>
      <Suspense fallback={<div style={{ minHeight: '100vh', background: design.tone }} />}>
        <design.Component key={`${id}?${query}`} invite={invite} />
      </Suspense>
      {window.top === window.self && q.get('open') !== '1' && <a className="back-chip" href={`#/demo/${id}`}>All designs</a>}
    </StartOpen.Provider>
  )
}

function App() {
  const { page, id, query } = useHash()
  const known = designs.some((d) => d.id === id)
  useEffect(() => { if (page !== 'preview') document.title = 'Kalyanakuri · Wedding invitation designs' }, [page])
  if (page === 'preview' && known) return <Preview id={id} query={query} />
  if (page === 'demo' && known) return <DemoPage id={id} />
  return <Dashboard />
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
