import type { EventItem } from '../data/types'

export const toDate = (local: string) => new Date(`${local}:00+05:30`)
const f = (local: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...o }).format(toDate(local))

export const day = (s: string) => f(s, { day: 'numeric' })
export const weekday = (s: string) => f(s, { weekday: 'long' })
export const month = (s: string) => f(s, { month: 'long' })
export const monthShort = (s: string) => f(s, { month: 'short' })
export const year = (s: string) => f(s, { year: 'numeric' })
export const longDate = (s: string) => `${weekday(s)}, ${day(s)} ${month(s)} ${year(s)}`
export const dotDate = (s: string) => f(s, { day: '2-digit', month: '2-digit', year: 'numeric' }).split('/').join(' · ')
export const time = (s: string) => f(s, { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase()
export const timeRange = (e: EventItem) => `${time(e.start)} – ${time(e.end)}`

const stamp = (s: string) => toDate(s).toISOString().replace(/[-:]|\.\d{3}/g, '')

export const mapUrl = (e: EventItem) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue}, ${e.address}`)}`

export function googleCalendarUrl(e: EventItem, couple: string) {
  const p = new URLSearchParams({ action: 'TEMPLATE', text: `${couple} · ${e.title}`, dates: `${stamp(e.start)}/${stamp(e.end)}`, location: `${e.venue}, ${e.address}` })
  return `https://calendar.google.com/calendar/render?${p}`
}

export function downloadIcs(e: EventItem, couple: string) {
  const esc = (t: string) => t.replace(/([,;\\])/g, '\\$1')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kalyanakuri//EN', 'BEGIN:VEVENT',
    `UID:${e.id}-${stamp(e.start)}@kalyanakuri`, `DTSTAMP:${stamp(e.start)}`, `DTSTART:${stamp(e.start)}`, `DTEND:${stamp(e.end)}`,
    `SUMMARY:${esc(`${couple} · ${e.title}`)}`, `LOCATION:${esc(`${e.venue}, ${e.address}`)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${e.title.replace(/\s+/g, '-')}.ics` })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
