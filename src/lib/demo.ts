import { samples } from '../data/samples'
import type { Invite, Person, Scope, Tradition } from '../data/types'
import { applyScope } from './scope'
import { toDate } from './dates'

export interface Tryout { t: Tradition; s: Scope; g: string; b: string; d: string; v: string }

const pad = (n: number) => String(n).padStart(2, '0')
const shift = (local: string, days: number) => {
  // India has no daylight saving, so shifting whole days in UTC+05:30 is exact.
  const x = new Date(toDate(local).getTime() + days * 86400000 + 19800000)
  return `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}-${pad(x.getUTCDate())}T${pad(x.getUTCHours())}:${pad(x.getUTCMinutes())}`
}

const rename = (p: Person, name: string, child: string): Person => {
  const full = name.trim().slice(0, 40)
  if (!full) return p
  return { first: full.split(/\s+/)[0].slice(0, 14), full, parents: `${child} of your parents’ names`, home: 'Your house name and town' }
}

/** The sample invitation with whatever the visitor typed laid over it. */
export function demoInvite(q: URLSearchParams, fallback: Tradition, fallbackScope: Scope = 'both'): Invite {
  const t = (q.get('t') ?? fallback) as Tradition
  const sc = q.get('s')
  const scope = (sc === 'both' || sc === 'wedding' || sc === 'reception' ? sc : fallbackScope) as Scope
  const base = applyScope(samples[t] ?? samples[fallback], scope)
  const main = base.events[base.main]
  const d = q.get('d'), v = q.get('v')?.trim().slice(0, 60)
  const delta = d && /^\d{4}-\d{2}-\d{2}$/.test(d)
    ? Math.round((toDate(`${d}T00:00`).getTime() - toDate(`${main.start.slice(0, 10)}T00:00`).getTime()) / 86400000) : 0
  return {
    ...base,
    groom: rename(base.groom, q.get('g') ?? '', 'Son'),
    bride: rename(base.bride, q.get('b') ?? '', 'Daughter'),
    events: base.events.map((e) => ({
      ...e, start: shift(e.start, delta), end: shift(e.end, delta),
      ...(v && e.id === main.id ? { venue: v, address: 'Kerala' } : {}),
    })),
  }
}

export const traditionName: Record<Tradition, string> = { hindu: 'Hindu', muslim: 'Muslim', christian: 'Christian', modern: 'Any faith' }
