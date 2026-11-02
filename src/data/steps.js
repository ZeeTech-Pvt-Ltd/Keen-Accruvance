import { UserPlus, ScanFace, Wallet, Eye } from 'lucide-react'

/* Shared by the homepage How It Works section and the /how-it-works page. */
export const STEPS = [
  {
    n: '01',
    label: 'Step one',
    icon: UserPlus,
    title: 'Register',
    body: 'Share a few basic details to create your profile.',
    bullets: [],
    chip: '',
  },
  {
    n: '02',
    label: 'Step two',
    icon: ScanFace,
    title: 'Verify',
    body: 'Confirm your identity so your account stays secure.',
    bullets: [],
    chip: '',
  },
  {
    n: '03',
    label: 'Step three',
    icon: Wallet,
    title: 'Add Funds',
    body: 'Deposit using any supported payment method.',
    bullets: [],
    chip: '',
  },
  {
    n: '04',
    label: 'Step four',
    icon: Eye,
    title: 'Explore Insights',
    body: 'Pick your markets, set your risk preferences and start reviewing AI-generated ideas.',
    bullets: [],
    chip: '',
  },
]
