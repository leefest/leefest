import Link from 'next/link'
import { awards, coverage, quotes } from '@/content/leefest'

export default function Praise() {
  return (
    <section className="wrap section" aria-labelledby="praise">
      <div className="split border-t border-ink pt-6">
        <h2 id="praise" className="text-title">
          Awards and press
        </h2>
        <div>
          <ul className="grid gap-10 md:grid-cols-2">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="text-title font-medium">{award.title}</p>
                <p className="mt-2 text-quiet">
                  {award.by}, {award.year}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {quotes.map((quote) => (
              <figure key={quote.by}>
                <blockquote className="text-lead">“{quote.text}”</blockquote>
                <figcaption className="mt-3 text-sm text-quiet">
                  {quote.href ? (
                    <a href={quote.href} className="link">
                      {quote.by}
                    </a>
                  ) : (
                    quote.by
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-16 text-quiet">Also covered by {new Intl.ListFormat('en-GB').format(coverage)}.</p>
          <p className="mt-3">
            <Link href="/press" className="link inline-block py-2">
              Press centre
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
