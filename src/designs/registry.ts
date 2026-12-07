import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Scope, Tradition } from '../data/types'
import type { DesignProps } from './types'

export interface Design {
  id: string
  name: string
  opening: string
  layout: string
  bestFor: string
  /** Wedding types whose wording suits this design; the first is the default demo */
  suits: Tradition[]
  /** What the demo guest is invited to by default */
  scope?: Scope
  /** Colour of the phone chrome around the demo */
  tone: string
  Component: LazyExoticComponent<ComponentType<DesignProps>>
}

const all: Tradition[] = ['hindu', 'muslim', 'christian', 'modern']
const from = (first: Tradition) => [first, ...all.filter((t) => t !== first)]

export const designs: Design[] = [
  { id: 'curtain-stage', name: 'Curtain Stage', opening: 'Stage curtains part under a spotlight', layout: 'A dancing couple, story chapters with taped photo prints and two threads that braid together', bestFor: 'An evening reception', suits: from('modern'), scope: 'reception', tone: '#101a33', Component: lazy(() => import('./curtain-stage')) },
  { id: 'wax-seal', name: 'Wax Seal', opening: 'Tap the seal and the envelope opens', layout: 'The classic scroll in maroon, olive or emerald', bestFor: 'Any wedding', suits: from('hindu'), tone: '#6e1f2b', Component: lazy(() => import('./wax-seal')) },
  { id: 'kasavu', name: 'Kasavu', opening: 'Light the nilavilakku and the gold-bordered drape parts', layout: 'Cloth texture, zari bands and swaying jasmine strings', bestFor: 'A Hindu muhurtham', suits: ['hindu'], tone: '#a77b1e', Component: lazy(() => import('./kasavu')) },
  { id: 'malabar-nikah', name: 'Malabar Nikah', opening: 'Lattice screens slide apart', layout: 'Arches, geometric tiles and a crescent night sky', bestFor: 'Nikah and Walima', suits: ['muslim'], tone: '#073b2f', Component: lazy(() => import('./malabar-nikah')) },
  { id: 'stained-glass', name: 'Stained Glass', opening: 'Glass panes fly together into a rose window', layout: 'An order-of-service programme with white lilies', bestFor: 'A church wedding', suits: ['christian'], tone: '#2b3150', Component: lazy(() => import('./stained-glass')) },
  { id: 'temple-doors', name: 'Temple Doors', opening: 'Carved wooden doors swing open as the bells ring', layout: 'Mural-art panels for each event and a swipeable story', bestFor: 'A temple wedding', suits: ['hindu'], tone: '#8a1c12', Component: lazy(() => import('./temple-doors')) },
  { id: 'palm-leaf', name: 'Palm Leaf', opening: 'Untie the cord and the manuscript fans out', layout: 'Horizontal palm leaves with Malayalam headings', bestFor: 'Traditional families', suits: ['hindu'], tone: '#4a2f16', Component: lazy(() => import('./palm-leaf')) },
  { id: 'backwater', name: 'Backwater Journey', opening: 'The morning mist clears over the water', layout: 'A houseboat follows the river past your milestones as you scroll', bestFor: 'A lakeside venue', suits: all, tone: '#14403f', Component: lazy(() => import('./backwater')) },
  { id: 'monsoon', name: 'Monsoon', opening: 'Wipe the fogged window with a finger', layout: 'Falling rain, deep greens and ripple chapters', bestFor: 'A monsoon wedding', suits: all, tone: '#12302a', Component: lazy(() => import('./monsoon')) },
  { id: 'sadya', name: 'Sadya Leaf', opening: 'A banana leaf rolls out', layout: 'Tap each dish to taste a part of the invitation', bestFor: 'A playful family wedding', suits: ['hindu', 'christian', 'modern'], tone: '#2c6b2b', Component: lazy(() => import('./sadya')) },
  { id: 'gold-scratch', name: 'Gold Scratch', opening: 'Scratch the gold foil to find the date', layout: 'One short card with a countdown', bestFor: 'A save-the-date', suits: all, tone: '#34302a', Component: lazy(() => import('./gold-scratch')) },
  { id: 'storybook', name: 'Love Storybook', opening: 'A hard-bound book opens', layout: 'Page-turning chapters, swiped or tapped', bestFor: 'A long love story', suits: all, tone: '#5a3a52', Component: lazy(() => import('./storybook')) },
  { id: 'boarding-pass', name: 'Boarding Pass', opening: 'Tear the stub off the ticket', layout: 'A flight path timeline with events on a departure board', bestFor: 'Guests flying in', suits: all, tone: '#0b2545', Component: lazy(() => import('./boarding-pass')) },
  { id: 'premiere', name: 'Premiere Night', opening: 'A film reel counts down', layout: 'A poster hero, families as the cast and events as showtimes', bestFor: 'Film lovers', suits: from('modern'), scope: 'reception', tone: '#1b1517', Component: lazy(() => import('./premiere')) },
  { id: 'wedding-times', name: 'The Wedding Times', opening: 'A newspaper spins into view', layout: 'A front page with headlines, notices and small ads', bestFor: 'A witty couple', suits: all, tone: '#3a362e', Component: lazy(() => import('./wedding-times')) },
  { id: 'story-taps', name: 'Story Taps', opening: 'Tap the ring to start the story', layout: 'Full-screen cards, one tap at a time', bestFor: 'Friends on their phones', suits: from('modern'), scope: 'reception', tone: '#4b176b', Component: lazy(() => import('./story-taps')) },
  { id: 'starlight', name: 'Starlight', opening: 'Stars drift together into your initials', layout: 'A night-sky chart and a constellation timeline', bestFor: 'A night reception', suits: from('modern'), scope: 'reception', tone: '#0b1030', Component: lazy(() => import('./starlight')) },
  { id: 'editorial', name: 'Quiet Editorial', opening: 'Large type fades in', layout: 'Photo-led magazine pages with very little motion', bestFor: 'Minimal taste', suits: from('christian'), tone: '#8d887c', Component: lazy(() => import('./editorial')) },
  { id: 'lilac-arch', name: 'Lilac Arch', opening: 'Tap the gold seal, the flap lifts and petals burst out', layout: 'An arched photo, stacked script names, a tile countdown and portraits in tilted gold frames', bestFor: 'Soft, modern couples', suits: from('hindu'), tone: '#3d1a6e', Component: lazy(() => import('./lilac-arch')) },
  { id: 'marigold-garden', name: 'Marigold Garden', opening: 'An envelope with pressed botanicals and a wax seal', layout: 'A full-photo cover under drifting petals, arch portraits with paisley corners and glass event cards', bestFor: 'A warm Kerala wedding', suits: from('hindu'), tone: '#6e1f2b', Component: lazy(() => import('./marigold-garden')) },
  { id: 'eucalyptus-pearl', name: 'Eucalyptus Pearl', opening: 'A green envelope dressed with white roses', layout: 'A white-title photo cover, raised rounded cards and magazine-style portraits', bestFor: 'Garden and church weddings', suits: from('christian'), tone: '#1f342b', Component: lazy(() => import('./eucalyptus-pearl')) },
  { id: 'emerald-clifftop', name: 'Emerald Clifftop', opening: 'An ivory envelope sealed in deep emerald', layout: 'A gold-foil cover over a night-green stage, arch portraits and glass cards', bestFor: 'Evening and nikah-style celebrations', suits: from('muslim'), tone: '#0d3b36', Component: lazy(() => import('./emerald-clifftop')) },
]
