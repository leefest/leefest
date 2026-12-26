import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Next from '@/components/Next'
import { awards, earlyActs, eras, founders, links, nominations, personalAwards, photos, type Award } from '@/content/leefest'
import { boilerplate, coverage, reviews } from '@/content/press'

const title = 'LeeFest press centre'
const description = 'Facts, awards, press coverage and downloads from LeeFest, the UK music festival that began in a back garden in 2006 and became Neverworld.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/press' },
  openGraph: { title, description, url: '/press', siteName: 'LeeFest', type: 'website', locale: 'en_GB', images: ['/opengraph-image.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
}

const years = eras.flatMap((era) => era.years)
const coverageYears = [...new Set(coverage.map(({ year }) => year))].sort((a, b) => b - a)
// Links only: every picture is already shown on the front page, and none should appear twice.
const downloads = [
  { name: 'Logo', files: [{ label: 'LeeFest logo (PNG)', src: '/leefest-logo.png' }] },
  { name: 'Posters', files: years.flatMap(({ year, poster }) => (poster ? [{ label: `${year}`, src: poster.src }] : [])) },
  {
    name: 'Photographs',
    files: [photos.gardenNight, photos.gardenFromStage, photos.main2008, photos.evening2012].map(({ caption, src }) => ({ label: caption, src })),
  },
]

const facts = [
  ['Ran', '3 August 2006 to 13 July 2014, with a year off in 2015'],
  ['Festivals', 'Nine, one every summer'],
  ['Co-founders', new Intl.ListFormat('en-GB').format(founders)],
  ['Homes', 'A garden and then a field in Beckenham, and Highams Hill Farm in Bromley'],
  ['Size', 'From about 150 people in 2006 to about 2,000 in 2010'],
  ['Name', 'LeeFest, with a capital F'],
  ['Afterwards', 'Neverworld, from 2016'],
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="split border-t border-ink pb-20 pt-6 lg:pb-28" aria-labelledby={id}>
      <h2 id={id} className="text-title">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  )
}

function AwardList({ awards, large }: { awards: (Award & { to?: string })[]; large?: boolean }) {
  return (
    <ul>
      {awards.map((award) => (
        <li key={award.title + award.year} className="grid gap-x-8 border-t border-rule py-4 sm:grid-cols-[1fr_4fr]">
          <p className="tabular-nums">{award.year}</p>
          <div>
            <p className={large ? 'text-title font-medium' : 'font-medium'}>{award.title}</p>
            <p className="text-quiet">
              {award.by}
              {award.to && `, to ${award.to}`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Press() {
  return (
    <>
      <header className="wrap split pb-20 pt-7 lg:pb-28 lg:pt-10">
        <Link href="/" className="block w-32 lg:w-[12.5rem]">
          <Image src="/leefest-logo.png" alt="LeeFest home" width={1241} height={900} priority sizes="(min-width: 1024px) 200px, 128px" className="h-auto w-full" />
        </Link>
        <div>
          <h1 className="text-opening">Press</h1>
          <p className="mt-7 max-w-2xl text-lead">{boilerplate.short}</p>
        </div>
      </header>

      <main className="wrap">
        <Section id="about" title="About LeeFest">
          <p className="max-w-2xl">{boilerplate.long}</p>
          <dl className="mt-12">
            {facts.map(([name, value]) => (
              <div key={name} className="grid gap-x-8 border-t border-rule py-4 sm:grid-cols-[1fr_4fr]">
                <dt className="font-medium">{name}</dt>
                <dd className="max-w-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="awards" title="Awards">
          <AwardList awards={awards} large />
          <h3 className="mb-5 mt-14 text-lead">Shortlisted</h3>
          <AwardList awards={nominations} />
          <h3 className="mb-5 mt-14 text-lead">Personal awards</h3>
          <AwardList awards={personalAwards} />
        </Section>

        <Section id="artists" title="Artists">
          <p className="max-w-2xl">
            Acts who played, or were on the bill, on their way up include{' '}
            {new Intl.ListFormat('en-GB').format(earlyActs.map(({ name, year }) => `${name} (${year})`))}.
          </p>
          <p className="mt-4">
            <Link href="/#acts" className="link inline-block py-2">
              What they did next
            </Link>
          </p>
        </Section>

        <Section id="coverage" title="Coverage">
          <div className="mb-14 grid gap-10 md:grid-cols-2">
            {reviews.map((review) => (
              <figure key={review.by}>
                <blockquote className="text-lead">“{review.text}”</blockquote>
                <figcaption className="mt-3 text-sm text-quiet">
                  <a href={review.href} className="link">
                    {review.by}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          {coverageYears.map((year) => (
            <div key={year} className="grid gap-x-8 border-t border-rule py-4 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_4fr]">
              <h3 className="tabular-nums">{year}</h3>
              <ul className="space-y-4">
                {coverage
                  .filter((item) => item.year === year)
                  .map((item) => (
                    <li key={item.href ?? item.outlet + item.title}>
                      <p className="font-medium">{item.href ? <a href={item.href} className="link">{item.title}</a> : item.title}</p>
                      <p className="text-quiet">
                        {item.outlet}, {item.date}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <p className="border-t border-rule pt-5 text-quiet">
            For festival coverage from 2016 onwards, see{' '}
            <a href={`${links.neverworld}/press`} className="link">
              Neverworld’s press page
            </a>
            .
          </p>
        </Section>

        <Section id="downloads" title="Downloads">
          <p className="max-w-2xl">
            These come from the festival’s own archive, and you can see them all on the{' '}
            <Link href="/" className="link">
              front page
            </Link>
            . Please ask us before using any other photograph from this site.
          </p>
          <dl className="mt-12">
            {downloads.map(({ name, files }) => (
              <div key={name} className="grid gap-x-8 border-t border-rule py-4 sm:grid-cols-[1fr_4fr]">
                <dt className="py-2 font-medium">{name}</dt>
                <dd className={name === 'Photographs' ? 'flex flex-col items-start' : 'flex flex-wrap gap-x-6'}>
                  {files.map(({ label, src }) => (
                    <a key={src} href={src} download className="link inline-block py-2 tabular-nums" aria-label={name === 'Posters' ? `${label} poster` : undefined}>
                      {label}
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
      <Next />
    </>
  )
}
