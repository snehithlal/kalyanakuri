import { useEffect, useRef } from 'react'

/** A canvas layer the guest rubs away: gold foil, window fog and so on. */
export function Scratch({ paint, onDone, brush = 26, threshold = 0.42, className }: {
  paint: (g: CanvasRenderingContext2D, w: number, h: number) => void; onDone: () => void; brush?: number; threshold?: number; className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const last = useRef<[number, number] | null>(null)
  const moves = useRef(0)
  const done = useRef(false)
  useEffect(() => {
    const c = ref.current!, w = c.offsetWidth, h = c.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1)
    c.width = w * d; c.height = h * d
    const g = c.getContext('2d')!
    g.scale(d, d); paint(g, w, h)
    // Paint again once web fonts arrive, unless the guest has already started rubbing.
    let live = true
    Promise.all(['600 30px Caveat', '28px "Pinyon Script"', '600 12px Inter'].map((f) => document.fonts.load(f)))
      .then(() => { if (live && moves.current === 0) { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); paint(g, w, h) } }, () => {})
    return () => { live = false }
  }, []) // eslint-disable-line

  const rub = (e: React.PointerEvent) => {
    if (!last.current || done.current) return
    const c = ref.current!, r = c.getBoundingClientRect(), g = c.getContext('2d')!
    const x = ((e.clientX - r.left) / r.width) * c.offsetWidth, y = ((e.clientY - r.top) / r.height) * c.offsetHeight
    g.globalCompositeOperation = 'destination-out'
    g.lineWidth = brush * 2; g.lineCap = 'round'
    g.beginPath(); g.moveTo(...last.current); g.lineTo(x + 0.1, y + 0.1); g.stroke()
    last.current = [x, y]
    if (++moves.current % 8 === 0) check()
  }
  const check = () => {
    const c = ref.current!, data = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
    let clear = 0, total = 0
    for (let i = 3; i < data.length; i += 4 * 97) { total++; if (data[i] < 40) clear++ }
    if (!done.current && clear / total > threshold) { done.current = true; onDone() }
  }
  return (
    <canvas ref={ref} className={className} style={{ touchAction: 'none' }} aria-label="Rub to reveal"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); last.current = [e.clientX - r.left, e.clientY - r.top]; rub(e) }}
      onPointerMove={rub} onPointerUp={() => { last.current = null; check() }} />
  )
}
