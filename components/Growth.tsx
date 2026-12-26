import { years, type Year } from '@/content/leefest'

const PEOPLE_PER_DOT = 50
const COLUMNS = 5
const ROWS = 20

function describe({ year, size }: Year) {
  if (size) return `${year}: ${size.label}`
  return year === 2015 ? '2015: no festival' : `${year}: no reliable figure`
}

function Dots({ size }: { size: NonNullable<Year['size']> }) {
  const open = size.kind === 'capacity'
  return (
    <>
      {Array.from({ length: Math.round(size.people / PEOPLE_PER_DOT) }, (_, n) => (
        <circle
          key={n}
          cx={(n % COLUMNS) * 10 + 5}
          cy={(ROWS - Math.floor(n / COLUMNS)) * 10 - 5}
          r={open ? 3.2 : 3.7}
          fill={open ? 'none' : 'currentColor'}
          stroke={open ? 'currentColor' : 'none'}
        />
      ))}
    </>
  )
}

/** One dot for every 50 people. Filled dots are attendance, open dots are capacity. */
export default function Growth() {
  return (
    <section className="wrap pb-20 lg:pb-32" aria-labelledby="growth">
      <div className="split border-t border-ink pt-6">
        <h2 id="growth" className="text-title">
          How it grew
        </h2>
        <p className="max-w-xl">
          We used to measure this in Portaloos. There were none in 2006, one in 2007, six in 2008 and 14 in 2009. Here it is in people, at 50 to a dot. Filled dots came. Open dots are the capacity, where we have no reliable count, and for 2011, 2013 and 2014 we have neither.
        </p>
      </div>
      <ul className="mt-12 grid grid-cols-12 gap-x-2 sm:gap-x-4 lg:gap-x-8">
        {years.map((entry) => (
          <li key={entry.year}>
            <span className="sr-only">{describe(entry)}</span>
            <svg viewBox={`0 0 ${COLUMNS * 10} ${ROWS * 10}`} className="block w-full" aria-hidden="true">
              {entry.size && <Dots size={entry.size} />}
            </svg>
            <div className="mt-3 border-t border-rule pt-2 text-xs sm:text-sm" aria-hidden="true">
              <p>
                <span className="hidden sm:inline">20</span>
                {String(entry.year).slice(2)}
              </p>
              <p className="hidden text-quiet lg:block">{entry.size?.short ?? (entry.year === 2015 ? 'Year off' : '')}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
