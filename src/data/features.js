import { Eye, ShieldCheck, Activity, MonitorCog, MonitorSmartphone } from 'lucide-react'

/* Shared by the homepage Features section and the /features page. */
export const FEATURES = [
  {
    id: '01',
    title: 'Insights With Reasons',
    body: 'Every suggestion explains the "why," so you learn as you trade.',
    bullets: [],
    featured: true,
    icon: Eye,
  },
  {
    id: '02',
    title: 'Built-In Risk Tools',
    body: 'Define stop-loss and take-profit levels before entering a trade.',
    bullets: [],
    featured: false,
    icon: ShieldCheck,
  },
  {
    id: '03',
    title: 'Smart Alerts',
    body: 'Get a heads-up when a market you follow makes a notable move.',
    bullets: [],
    featured: false,
    icon: Activity,
  },
  {
    id: '04',
    title: 'One Clean Dashboard',
    body: 'Balance, open positions and performance, all in one view.',
    bullets: [],
    featured: false,
    icon: MonitorCog,
  },
  {
    id: '05',
    title: 'Any Screen, Anywhere',
    body: 'Works smoothly on desktop, tablet and mobile browsers.',
    bullets: [],
    featured: false,
    icon: MonitorSmartphone,
  },
]
