import Garden, { type GardenTheme } from './garden'
import type { DesignProps } from './types'

const theme: GardenTheme = {
  key: 'eucalyptus', cream: '#fcfaf7', surface: '#f7f4ee', main: '#2f483d', deep: '#1f342b', gold: '#d4af37', goldLight: '#f7eab7', goldDeep: '#a8842f', ink: '#1f2b26', inkSoft: '#4c5c55', tint: '#e6efea',
  paper: ['#46665a', '#2f483d'], stage: 'radial-gradient(ellipse at 50% 40%, #ffffff 0%, #e6efea 66%, #d3e0d9 100%)', wax: ['#f7eab7', '#d4af37', '#a8842f'],
  petals: ['#ffffff', '#e6efea', '#e5c687', '#a9c2b4'], hero: 'white', card: 'raised', couple: 'editorial', roses: true, photo: 5, welcome: 'Save the day',
}

export default function EucalyptusPearl({ invite }: DesignProps) { return <Garden invite={invite} theme={theme} /> }
