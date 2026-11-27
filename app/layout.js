import Script from 'next/script'
import '../src/index.css'

export const metadata = {
  metadataBase: new URL('https://keen-accruvance.com'),
  verification: {
    google: '3X3A8787iLWpP6tIMrCg7mhjX2aUrBtKtq6FdWsnkiI',
  },
  title: 'Keen Accruvance | AI Trading Platform & Market Insights',
  description:
    'AI trading platform tracking crypto, forex, stocks and commodities around the clock. Get clear insights and stay in charge. Start your free demo.',
  applicationName: 'Keen Accruvance',
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Keen Accruvance',
    url: 'https://keen-accruvance.com/',
    title: 'Keen Accruvance | AI Trading Platform & Market Insights',
    description:
      'AI trading platform tracking crypto, forex, stocks and commodities around the clock. Get clear insights and stay in charge. Start your free demo.',
    locale: 'en_US',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Keen Accruvance' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@keenaccruvance',
    title: 'Keen Accruvance | AI Trading Platform & Market Insights',
    description:
      'AI trading platform tracking crypto, forex, stocks and commodities around the clock. Get clear insights and stay in charge. Start your free demo.',
    images: ['/og.png'],
  },
}

export const viewport = {
  themeColor: '#087A5B',
}

const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://keen-accruvance.com/#organization',
  name: 'Keen Accruvance',
  url: 'https://keen-accruvance.com/',
  logo: 'https://keen-accruvance.com/favicon.svg',
  email: 'support@keen-accruvance.com',
  description:
    'AI-powered trading platform combining automated strategies, real-time market intelligence and security-focused infrastructure.',
}

const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://keen-accruvance.com/#website',
  url: 'https://keen-accruvance.com/',
  name: 'Keen Accruvance',
  publisher: { '@id': 'https://keen-accruvance.com/#organization' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_LD) }}
        />
      </head>
      <body>
        {children}

        {/* Google Tag Manager */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WR37QWCR"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  )
}
