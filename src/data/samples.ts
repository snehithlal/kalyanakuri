import { samplePhotos } from '../art/photos'
import type { Invite, Tradition } from './types'

// Every name, house and venue below is made up for the demos.
const story = [
  { when: '2022', title: 'First hello', text: 'A shared umbrella on a rainy afternoon, and a conversation that missed two buses.' },
  { when: '2024', title: 'Chai and long walks', text: 'Weekends turned into a habit. Neither of us wanted to be the first to head home.' },
  { when: '2025', title: 'The question', text: 'At the top of a misty hill, with cold hands and a very warm yes.' },
  { when: '2026', title: 'Two families, one table', text: 'Sweets were exchanged, dates were argued over, and everyone agreed on the food.' },
]
const base = { story, photos: samplePhotos, rsvpPhone: '910000000000', main: 1, scope: 'both' as const }

export const samples: Record<Tradition, Invite> = {
  hindu: {
    ...base, tradition: 'hindu',
    groom: { first: 'Nikhil', full: 'Nikhil Menon', parents: 'Son of Mr. Raghavan & Mrs. Latha', home: 'Thekkedath House, Thrissur' },
    bride: { first: 'Anjali', full: 'Anjali Nair', parents: 'Daughter of Mr. Mohanan & Mrs. Sreedevi', home: 'Puthenveedu, Palakkad' },
    native: 'ശുഭ വിവാഹം',
    blessing: 'With the blessings of our elders',
    inviteLine: 'We invite you and your family to bless us on our wedding day',
    events: [
      { id: 'eve', kind: 'pre', title: 'Wedding Eve', start: '2027-01-23T17:00', end: '2027-01-23T21:00', venue: 'Thekkedath House', address: 'Thrissur, Kerala' },
      { id: 'muhurtham', kind: 'wedding', title: 'Muhurtham', start: '2027-01-24T10:30', end: '2027-01-24T11:15', venue: 'Nila Gardens (sample venue)', address: 'Thrissur, Kerala' },
      { id: 'reception', kind: 'reception', title: 'Reception', start: '2027-01-31T18:00', end: '2027-01-31T21:30', venue: 'Lotus Hall (sample venue)', address: 'Palakkad, Kerala' },
    ],
    dress: { note: 'Traditional wear in warm colours', colors: [{ name: 'Maroon', hex: '#7b1e2b' }, { name: 'Gold', hex: '#c9a24b' }, { name: 'Ivory', hex: '#f4ecd8' }] },
    closing: 'Your presence is our greatest blessing',
    receptionWords: { native: 'സ്വീകരണം', blessing: 'With the blessings of our elders', inviteLine: 'We invite you and your family to join us at our wedding reception', closing: 'Your presence is our greatest blessing' },
  },
  muslim: {
    ...base, tradition: 'muslim',
    groom: { first: 'Faizan', full: 'Faizan Rahman', parents: 'Son of Mr. Abdul Rahman & Mrs. Safiya', home: 'Darussalam, Kozhikode' },
    bride: { first: 'Ameena', full: 'Ameena Basheer', parents: 'Daughter of Mr. Basheer & Mrs. Rasiya', home: 'Baithul Noor, Malappuram' },
    native: 'بَارَكَ اللَّهُ لَكُمَا',
    blessing: 'In the name of Allah, the Most Gracious, the Most Merciful',
    inviteLine: 'We request the pleasure of your company and your prayers',
    events: [
      { id: 'mehndi', kind: 'pre', title: 'Mehndi Night', start: '2027-02-11T18:00', end: '2027-02-11T22:00', venue: 'Baithul Noor', address: 'Malappuram, Kerala' },
      { id: 'nikah', kind: 'wedding', title: 'Nikah', start: '2027-02-12T11:00', end: '2027-02-12T12:30', venue: 'Crescent Hall (sample venue)', address: 'Malappuram, Kerala' },
      { id: 'walima', kind: 'reception', title: 'Walima', start: '2027-02-13T12:30', end: '2027-02-13T16:00', venue: 'Seaview Pavilion (sample venue)', address: 'Kozhikode, Kerala' },
    ],
    dress: { note: 'Festive, modest wear', colors: [{ name: 'Emerald', hex: '#0f5e4d' }, { name: 'Ivory', hex: '#f3eee0' }, { name: 'Antique gold', hex: '#b9975b' }] },
    closing: 'Keep us in your duas',
    receptionWords: { native: 'بَارَكَ اللَّهُ لَكُمَا', blessing: 'In the name of Allah, the Most Gracious, the Most Merciful', inviteLine: 'We request the pleasure of your company at our Walima', closing: 'Keep us in your duas' },
  },
  christian: {
    ...base, tradition: 'christian',
    groom: { first: 'Joel', full: 'Joel Mathew', parents: 'Son of Mr. Mathew & Mrs. Elizabeth', home: 'Kizhakkel House, Kottayam' },
    bride: { first: 'Anna', full: 'Anna Thomas', parents: 'Daughter of Mr. Thomas & Mrs. Mercy', home: 'Rose Villa, Pathanamthitta' },
    native: 'വിവാഹ ക്ഷണക്കത്ത്',
    blessing: 'What therefore God hath joined together, let not man put asunder. Matthew 19:6',
    inviteLine: 'Together with our families, we invite you to witness our holy matrimony',
    events: [
      { id: 'betrothal', kind: 'pre', title: 'Betrothal', start: '2027-01-30T16:00', end: '2027-01-30T17:30', venue: 'Grace Chapel (sample venue)', address: 'Pathanamthitta, Kerala' },
      { id: 'matrimony', kind: 'wedding', title: 'Holy Matrimony', start: '2027-02-06T11:00', end: '2027-02-06T12:30', venue: 'Hillside Church (sample venue)', address: 'Kottayam, Kerala' },
      { id: 'reception', kind: 'reception', title: 'Reception', start: '2027-02-06T13:00', end: '2027-02-06T16:00', venue: 'Garden Court (sample venue)', address: 'Kottayam, Kerala' },
    ],
    dress: { note: 'Pastels and soft neutrals', colors: [{ name: 'Ivory', hex: '#f5f0e6' }, { name: 'Sage', hex: '#9caf94' }, { name: 'Dusty blue', hex: '#8aa2b8' }] },
    closing: 'Come, rejoice with us',
    receptionWords: { native: 'സ്വീകരണം', blessing: 'Together with our families', inviteLine: 'We invite you to celebrate our wedding reception with us', closing: 'Come, rejoice with us' },
  },
  modern: {
    ...base, tradition: 'modern', main: 0,
    groom: { first: 'Rahul', full: 'Rahul Varma', parents: 'Son of Mr. Suresh & Mrs. Priya', home: 'Kochi' },
    bride: { first: 'Diya', full: 'Diya Krishnan', parents: 'Daughter of Mr. Krishnan & Mrs. Uma', home: 'Bengaluru' },
    native: 'സ്വാഗതം',
    blessing: 'Together with their families',
    inviteLine: 'invite you to celebrate their wedding',
    events: [
      { id: 'ceremony', kind: 'wedding', title: 'Wedding Ceremony', start: '2027-03-20T11:00', end: '2027-03-20T12:30', venue: 'Marine Hall (sample venue)', address: 'Fort Kochi, Kerala' },
      { id: 'reception', kind: 'reception', title: 'Wedding Reception', start: '2027-03-20T18:00', end: '2027-03-20T22:00', venue: 'Harbour Club (sample venue)', address: 'Fort Kochi, Kerala' },
    ],
    dress: { note: 'We would love to see you in one of these', colors: [{ name: 'Burgundy', hex: '#6d1f33' }, { name: 'Navy', hex: '#1b2a4a' }] },
    closing: 'We can’t wait to celebrate with you',
    receptionWords: { native: 'സ്വാഗതം', blessing: 'Together with their families', inviteLine: 'invite you to celebrate their wedding reception', closing: 'We can’t wait to celebrate with you' },
  },
}
