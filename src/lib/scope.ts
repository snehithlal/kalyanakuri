import type { Invite, Scope } from '../data/types'

export const scopeName: Record<Scope, string> = { both: 'Wedding and reception', wedding: 'Wedding only', reception: 'Reception only' }

/**
 * One invitation, three guest lists. Everyone gets the same couple and design,
 * but a reception-only guest never sees the ceremony, and a wedding-only guest never sees the reception.
 */
export function applyScope(invite: Invite, scope: Scope): Invite {
  let events = invite.events
  if (scope === 'wedding') events = events.filter((e) => e.kind !== 'reception')
  if (scope === 'reception') events = events.filter((e) => e.kind === 'reception')
  if (!events.length) events = invite.events // an invitation must never be empty
  const want = scope === 'reception' ? 'reception' : 'wedding'
  const main = Math.max(0, events.findIndex((e) => e.kind === want))
  return scope === 'reception' && events.every((e) => e.kind === 'reception')
    ? { ...invite, ...invite.receptionWords, scope, events, main }
    : { ...invite, scope, events, main }
}

/** Short phrases that change with what the guest is invited to. */
export function words(invite: Invite) {
  const reception = invite.scope === 'reception'
  return {
    reception,
    /** "Nikhil & Anjali ..." */
    lead: reception ? 'are celebrating their reception' : 'are getting married',
    /** "We are getting married on ..." */
    leadFirst: reception ? 'We are celebrating our reception on' : 'We are getting married on',
    invitation: reception ? 'Reception invitation' : 'Wedding invitation',
    eventsHeading: reception ? 'The reception' : invite.events.length > 1 ? 'Wedding events' : 'The wedding',
    story: reception ? 'shared their love story' : 'shared their wedding story',
    tag: reception ? 'A reception story' : 'A wedding story',
    feast: reception ? 'are serving a feast' : 'are serving a wedding feast',
    ticketClass: reception ? 'Reception class' : 'Wedding class',
    ceremony: invite.tradition === 'muslim' ? (reception ? 'The Walima of' : 'The Nikah of') : reception ? 'The reception of' : 'The wedding of',
    dateWord: reception ? 'Reception date' : 'Wedding date',
  }
}
