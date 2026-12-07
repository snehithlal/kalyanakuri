export function Lamp({ lit = true, size = 120, color = '#c9962e' }: { lit?: boolean; size?: number; color?: string }) {
  return (
    <svg width={size * 0.6} height={size} viewBox="0 0 72 120" aria-hidden className={`lamp ${lit ? 'lit' : ''}`}>
      <g fill={color}>
        <path d="M18 116h36l-8-10H26z" /><rect x="32" y="48" width="8" height="60" /><ellipse cx="36" cy="82" rx="9" ry="5" /><ellipse cx="36" cy="62" rx="7" ry="4" />
        <path d="M6 40h60q-6 14-30 14T6 40z" /><ellipse cx="36" cy="40" rx="30" ry="4" /><path d="M33 22h6v18h-6z" /><circle cx="36" cy="22" r="4" />
      </g>
      {lit && [10, 36, 62].map((x, i) => (
        <g key={x} className="flame" style={{ transformOrigin: `${x}px 38px`, animationDelay: `${i * 0.2}s` }}>
          <path d={`M${x} ${i === 1 ? 2 : 20}q10 12 0 ${i === 1 ? 20 : 19}q-10-7 0-${i === 1 ? 20 : 19}z`} fill="#ffb627" />
          <circle cx={x} cy={i === 1 ? 16 : 33} r="3" fill="#fff3c4" />
        </g>
      ))}
    </svg>
  )
}

export function Flourish({ color = 'currentColor', width = 180 }: { color?: string; width?: number }) {
  return (
    <svg width={width} height="22" viewBox="0 0 180 22" fill="none" stroke={color} strokeWidth="1.200" aria-hidden style={{ display: 'block', margin: '14px auto' }}>
      <path d="M2 11h62q12 0 14-7t-6-2M178 11h-62q-12 0-14-7t6-2" /><path d="M90 3l8 8-8 8-8-8z" fill={color} />
    </svg>
  )
}

export function Palm({ x = 0, h = 160, color = '#123' }: { x?: number; h?: number; color?: string }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={color} fill="none" strokeLinecap="round">
      <path d={`M0 0q10-${h / 2} -2-${h}`} strokeWidth="6" />
      <path d={`M-2 -${h}q-34-14-52 14M-2 -${h}q34-18 54 10M-2 -${h}q-10-34-42-34M-2 -${h}q14-32 42-30M-2 -${h}q-40 4-44 36M-2 -${h}q38 2 40 36`} strokeWidth="4" />
    </g>
  )
}

export function Houseboat({ width = 150 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 160 90" aria-hidden>
      <path d="M4 58q76 18 152-8-12 30-40 34H40Q14 80 4 58z" fill="#5a3a22" />
      <path d="M28 60q6-44 56-44t52 40q-54 12-108 4z" fill="#c9a05a" />
      <path d="M32 46q50 10 100-2M42 31q42 9 78 0M58 20v44M84 16v50M108 21v42" stroke="#8a6431" strokeWidth="2" fill="none" />
      <g fill="#2d1c10"><rect x="52" y="40" width="14" height="18" rx="7" /><rect x="90" y="40" width="14" height="18" rx="7" /></g>
    </svg>
  )
}
