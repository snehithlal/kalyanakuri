// Original flat illustrations of a couple, dressed to suit the tradition. No real likeness.
export type Attire = 'hindu' | 'muslim' | 'christian' | 'gala'

const looks = {
  hindu: { top: '#f6efdc', trim: '#c9a24b', groomLow: '#f6efdc', dress: '#a3202f', dressTrim: '#e8c264' },
  muslim: { top: '#efe6d0', trim: '#b9975b', groomLow: '#e5dac0', dress: '#0f6b57', dressTrim: '#d9bd7a' },
  christian: { top: '#2c3347', trim: '#d8d2c4', groomLow: '#222838', dress: '#fbf8f2', dressTrim: '#d6cbb5' },
  gala: { top: '#191a20', trim: '#c9a24b', groomLow: '#121318', dress: '#79c9b8', dressTrim: '#c9efe6' },
}

export function Couple({ attire = 'hindu', width = 240, dancing = false }: { attire?: Attire; width?: number; dancing?: boolean }) {
  const c = looks[attire]
  const skin = '#b8795a', skin2 = '#c58a68', hair = '#1d1210'
  return (
    <svg className="couple" width={width} viewBox="0 0 240 280" aria-hidden>
      {/* groom */}
      <g>
        <path d="M60 178h44l-4 92H86l-4-70-4 70H64z" fill={c.groomLow} />
        {attire === 'hindu' && <path d="M82 180v90M62 262h40" stroke={c.trim} strokeWidth="3" fill="none" />}
        <path d="M58 100q24-16 48 0l3 86H55z" fill={c.top} />
        <path d="M82 96v88" stroke={c.trim} strokeWidth="2" />
        {(attire === 'christian' || attire === 'gala') && <><path d="M72 96l10 28 10-28z" fill="#fff" /><path d="M76 99l6 4 6-4v9l-6-4-6 4z" fill="#111" /></>}
        <rect x="76" y="80" width="12" height="16" fill={skin} />
        <circle cx="82" cy="66" r="21" fill={skin} />
        <path d="M60 66q0-30 26-27 20 0 18 24-9-12-24-12-13 2-20 15z" fill={hair} />
        <path d="M70 74q12 18 25 0-3 17-12 17t-13-17z" fill={hair} opacity=".85" />
        {attire === 'muslim' && <path d="M62 52q20-24 40 0z" fill="#f7f2e4" stroke={c.trim} />}
        <path d={dancing ? 'M102 106q26-8 30-46' : 'M104 106q16 34 12 62'} stroke={c.top} strokeWidth="12" fill="none" strokeLinecap="round" />
        <circle cx={dancing ? 132 : 116} cy={dancing ? 56 : 171} r="6" fill={skin} />
        <path d="M60 106q-12 34-8 62" stroke={c.top} strokeWidth="12" fill="none" strokeLinecap="round" />
        <ellipse cx="70" cy="271" rx="12" ry="5" fill="#120c0a" /><ellipse cx="96" cy="271" rx="12" ry="5" fill="#120c0a" />
      </g>
      {/* bride */}
      <g>
        {attire === 'christian' && <path d="M160 52q46 6 46 96l-30-8-30 8q-6-90 14-96z" fill="#fff" opacity=".55" />}
        <circle cx={attire === 'gala' ? 178 : 182} cy="74" r="15" fill={hair} />
        <path d="M146 120q18-12 36 0l-4 40h-28z" fill={c.dress} />
        <path d="M150 156h28q10 46 38 112-52 14-104 0 28-66 38-112z" fill={c.dress} />
        <path d="M114 262q50 14 100 0" stroke={c.dressTrim} strokeWidth="6" fill="none" />
        {attire === 'hindu' && <path d="M150 118q26 30 30 74l24 70" stroke={c.dressTrim} strokeWidth="9" fill="none" opacity=".9" />}
        <path d="M140 168l-12 92M164 164v104M188 170l12 90" stroke="#000" opacity=".09" strokeWidth="5" />
        <rect x="158" y="96" width="11" height="22" fill={skin2} />
        <circle cx="163" cy="84" r="19" fill={skin2} />
        <path d="M143 86q-2-27 22-27t20 30q-8-18-24-18-11 2-18 15z" fill={hair} />
        {attire === 'muslim' && <path d="M141 88q-4-38 24-36 28 2 22 38l8 42q-14-6-16-26 4-30-18-34-18 4-16 28l-14 26z" fill={c.dressTrim} />}
        {attire === 'hindu' && <g fill="#fff8e8">{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={180 + Math.sin(i) * 5 + i} cy={66 + i * 7} r="3.600" />)}</g>}
        {(attire === 'hindu' || attire === 'muslim') && <path d="M152 108q11 14 22 0" stroke="#f3c653" strokeWidth="3" fill="none" />}
        <path d={dancing ? 'M148 122q-16-26-16-64' : 'M148 122q-18 24-32 48'} stroke={skin2} strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M180 122q22 20 12 48" stroke={skin2} strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}
