// Original placeholder "photos", drawn as SVG so no real person appears in any demo.
const scenes = [
  { sky: ['#f6c177', '#c8553d'], land: '#4a2c2a', sun: '#ffe3a3', kind: 'hills' },
  { sky: ['#a8dadc', '#2a6f77'], land: '#16413f', sun: '#f1faee', kind: 'palms' },
  { sky: ['#31405f', '#10162b'], land: '#080c18', sun: '#f4e7b0', kind: 'night' },
  { sky: ['#f3e5dc', '#c9a79b'], land: '#6d4c41', sun: '#fff8f0', kind: 'arch' },
  { sky: ['#bde0fe', '#f4d8b4'], land: '#8a6a4f', sun: '#fffbe6', kind: 'sea' },
  { sky: ['#9db4a0', '#3f5f4a'], land: '#1f3326', sun: '#e8f0d8', kind: 'hills' },
]

function figures(x: number, y: number) {
  return `<g transform="translate(${x} ${y})" fill="#1c1412">
  <circle cx="0" cy="-112" r="17"/><path d="M-19 -92q19-9 38 0l6 52h-9l-3 40h-11l-1-38-1 38h-11l-3-40h-9z"/>
  <circle cx="52" cy="-104" r="16"/><circle cx="65" cy="-108" r="9"/><path d="M38 -87q14-7 28 0l7 34 17 53H14l17-53z"/>
  </g>`
}

export function samplePhoto(i: number): string {
  const s = scenes[i % scenes.length]
  let extra = ''
  if (s.kind === 'hills') extra = `<path d="M0 330q110-90 210-20t190-30v220H0z" fill="${s.land}" opacity=".55"/>`
  if (s.kind === 'palms') extra = [40, 330, 365].map((x, k) => `<g transform="translate(${x} ${300 + k * 14})" stroke="${s.land}" fill="none" stroke-width="7" stroke-linecap="round"><path d="M0 110Q8 40 ${k * 6 - 6} -50"/><path d="M${k * 6 - 6} -50q-40-14-62 14M${k * 6 - 6} -50q38-20 62 6M${k * 6 - 6} -50q-14-38-48-40M${k * 6 - 6} -50q16-34 46-34" stroke-width="5"/></g>`).join('')
  if (s.kind === 'night') extra = Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 97) % 400}" cy="${(k * 53) % 280}" r="${(k % 3) + 1}" fill="#fff" opacity="${0.25 + (k % 5) / 8}"/>`).join('')
  if (s.kind === 'arch') extra = `<path d="M80 420V210a120 120 0 01240 0v210" fill="none" stroke="#a97c6b" stroke-width="16"/><g fill="#e8a2a8">${Array.from({ length: 22 }, (_, k) => { const a = Math.PI + (k / 21) * Math.PI; return `<circle cx="${200 + Math.cos(a) * 120}" cy="${210 + Math.sin(a) * 120}" r="${9 + (k % 3) * 3}"/>` }).join('')}</g>`
  if (s.kind === 'sea') extra = `<rect y="320" width="400" height="90" fill="#5e9fb5"/><path d="M0 345h400M30 368h340" stroke="#fff" opacity=".45" stroke-width="3"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs>
  <rect width="400" height="500" fill="url(#g)"/><circle cx="${110 + (i % 3) * 90}" cy="125" r="42" fill="${s.sun}" opacity=".92"/>${extra}
  <path d="M0 405q200-34 400 0v95H0z" fill="${s.land}"/>${figures(172, 418)}
  <text x="200" y="478" text-anchor="middle" font-family="sans-serif" font-size="15" letter-spacing="4" fill="#fff" opacity=".7">SAMPLE PHOTO</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const samplePhotos = Array.from({ length: 6 }, (_, i) => samplePhoto(i))

/** A single-figure placeholder portrait (head and shoulders), for couple cards. */
export function samplePortrait(kind: 'groom' | 'bride', hue = 0): string {
  const bg = [['#d9c7f0', '#8d6bbf'], ['#f3d9c4', '#c98f6e'], ['#cfe3d6', '#5f8f78']][hue % 3]
  const body = kind === 'groom'
    ? `<path d="M70 500q0-120 130-150 130 30 130 150z" fill="#241a2e"/><path d="M168 352l32 70 32-70z" fill="#f5efe6"/><circle cx="200" cy="262" r="62" fill="#2b1d17"/><circle cx="200" cy="270" r="54" fill="#8a5a44"/><path d="M150 252q50-70 100 0q-20-26-50-26t-50 26z" fill="#1a110d"/>`
    : `<path d="M54 500q0-130 146-156 146 26 146 156z" fill="#b5395a"/><path d="M150 356q50 40 100 0" stroke="#f0c75e" stroke-width="7" fill="none"/><path d="M130 290q-14 110 6 150h128q20-40 6-150-6-86-70-86t-70 86z" fill="#1d120f"/><circle cx="200" cy="270" r="52" fill="#9b6650"/><circle cx="200" cy="228" r="5" fill="#d33a4f"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/>${body}<text x="200" y="482" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="4" fill="#fff" opacity=".75">SAMPLE PHOTO</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
