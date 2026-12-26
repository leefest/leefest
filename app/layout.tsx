import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { awards, founders } from '@/content/leefest'
import './globals.css'

const sans = Instrument_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-sans' })

const title = 'LeeFest: the festival that started in a back garden, 2006 to 2017'
const description =
  'The story of LeeFest, from 150 people in a back garden in Beckenham in 2006 to an award-winning, volunteer-run independent festival. Posters, photos, line-ups and the people who made it.'

export const metadata: Metadata = {
  metadataBase: new URL('https://leefest.com'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'LeeFest', type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = { themeColor: '#f7f7f5' }

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LeeFest',
  url: 'https://leefest.com',
  logo: 'https://leefest.com/leefest-logo.png',
  description,
  foundingDate: '2006-08-03',
  dissolutionDate: '2017-12-13',
  foundingLocation: { '@type': 'Place', name: 'Beckenham, London' },
  founder: founders.map((name) => ({ '@type': 'Person', name })),
  award: awards.map((award) => `${award.title}, ${award.by} ${award.year}`),
  sameAs: ['https://en.wikipedia.org/wiki/LeeFest'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  )
}
