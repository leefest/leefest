import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { awards, founders, links } from '@/content/leefest'
import './globals.css'

const sans = Instrument_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' })

const title = 'LeeFest: the festival that started in a back garden, 2006 to 2015'
const description =
  'The story of LeeFest, from 150 people in a back garden in Beckenham in 2006 to an award-winning independent festival run by volunteers, a year off and an Android advert in 2015, and what became Neverworld.'

export const metadata: Metadata = {
  metadataBase: new URL('https://leefest.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'LeeFest', type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
  // Proves ownership to Google Search Console. Keep it, or access is lost.
  verification: { google: 'zer8_VHXwYcnhWbvKmjKlD6J7EhPIzRWjJtMKTNxnU4' },
}

export const viewport: Viewport = { themeColor: '#f7f7f5' }

/** neverworld.co.uk uses the same two ids, so search engines can join the halves of the story. */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'LeeFest',
      url: 'https://leefest.com/',
      about: { '@id': 'https://leefest.com/#leefest' },
      mentions: { '@id': 'https://neverworld.co.uk/#neverworld' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://leefest.com/#leefest',
      name: 'LeeFest',
      url: 'https://leefest.com/',
      logo: 'https://leefest.com/leefest-logo.png',
      description: `${description} From 2016 the festival continued as Neverworld.`,
      foundingDate: '2006-08-03',
      foundingLocation: { '@type': 'Place', name: 'Beckenham, London' },
      founder: founders.map((name) => ({
        '@type': 'Person',
        name,
        // The same id as leedenny.com, so search engines know it is the same person.
        ...(name === 'Lee Denny' && { '@id': `${links.leeDenny}/#lee-denny`, url: `${links.leeDenny}/` }),
      })),
      award: awards.map((award) => `${award.title}, ${award.by} ${award.year}`),
      sameAs: ['https://en.wikipedia.org/wiki/LeeFest'],
    },
    {
      '@type': 'Organization',
      '@id': 'https://neverworld.co.uk/#neverworld',
      name: 'Neverworld',
      url: 'https://neverworld.co.uk/',
      description: 'The festival that LeeFest became, from 2016.',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Analytics />
      </body>
    </html>
  )
}
