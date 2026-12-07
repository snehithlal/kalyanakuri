import Garden, { type GardenTheme } from './garden'
import type { DesignProps } from './types'

const theme: GardenTheme = {
  key: 'marigold', cream: '#faf3e7', surface: '#fbf7f2', main: '#6e1f2b', deep: '#45101b', gold: '#c9a24b', goldLight: '#e8d29a', goldDeep: '#a8842f', ink: '#2a1e1a', inkSoft: '#6b5044', tint: '#e8c5c0',
  paper: ['#f6efe1', '#ede3d0'], stage: 'radial-gradient(ellipse at 50% 42%, #f2eadd 0%, #e3d9c8 62%, #d6cab6 100%)', wax: ['#93374a', '#6e1f2b', '#45101b'],
  petals: ['#e0a33d', '#e8c5c0', '#b07a75', '#faf3e7'], hero: 'gold', card: 'glass', couple: 'arch', roses: false, photo: 0, welcome: 'Counting down to the day',
}

export default function MarigoldGarden({ invite }: DesignProps) { return <Garden invite={invite} theme={theme} /> }
