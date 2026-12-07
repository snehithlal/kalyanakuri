/** 'modern' is a couple with no particular tradition. */
export type Tradition = 'hindu' | 'muslim' | 'christian' | 'modern'

/** What a guest is invited to: the wedding only, the reception only, or both. */
export type Scope = 'both' | 'wedding' | 'reception'

/** An event is a prelude (eve, mehndi, betrothal), the ceremony itself, or the reception. */
export type EventKind = 'pre' | 'wedding' | 'reception'

export interface Person { first: string; full: string; parents: string; home: string }

export interface EventItem {
  id: string
  kind: EventKind
  title: string
  /** Local India time, YYYY-MM-DDTHH:mm */
  start: string
  end: string
  venue: string
  address: string
}

export interface Invite {
  tradition: Tradition
  /** Which of the events this guest sees */
  scope: Scope
  groom: Person
  bride: Person
  /** Short line in the family's own script, optional */
  native: string
  blessing: string
  inviteLine: string
  events: EventItem[]
  /** Index of the event that drives the date and countdown */
  main: number
  story: { when: string; title: string; text: string }[]
  photos: string[]
  dress: { note: string; colors: { name: string; hex: string }[] }
  /** Digits with country code; empty hides the RSVP button */
  rsvpPhone: string
  closing: string
  /** Wording used instead of the above when the guest is invited to the reception only */
  receptionWords: { native: string; blessing: string; inviteLine: string; closing: string }
}
