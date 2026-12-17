import HowItWorksPage from '@/components/HowItWorksPage'
import { pageMetadata } from '@/metadata'

export const metadata = pageMetadata({
  title: 'How Keen Accruvance Works: 4 Steps to Your First Insight',
  description:
    'From sign-up to first insight in 4 simple steps. Create your free demo account, verify your identity and explore AI-generated trade ideas. Get started.',
  path: '/how-it-works',
})

export default function Page() {
  return <HowItWorksPage />
}
