import Garden, { type GardenTheme } from './garden'
import type { DesignProps } from './types'

const theme: GardenTheme = {
  key: 'emerald', cream: '#faf7f2', surface: '#fdfbf7', main: '#0d3b36', deep: '#082824', gold: '#d4af37', goldLight: '#f3e29f', goldDeep: '#b89228', ink: '#1a2926', inkSoft: '#455a55', tint: '#a3c9b8',
  paper: ['#f6f0e2', '#e9e0cc'], stage: 'radial-gradient(ellipse at 50% 42%, #165b53 0%, #0d3b36 62%, #082824 100%)', wax: ['#2a8076', '#0d3b36', '#06201d'],
  petals: ['#f3e29f', '#a3c9b8', '#d4af37', '#d4e6df'], hero: 'gold', card: 'glass', couple: 'arch', roses: false, photo: 1, welcome: 'The celebration begins in',
}

export default function EmeraldClifftop({ invite }: DesignProps) { return <Garden invite={invite} theme={theme} /> }
