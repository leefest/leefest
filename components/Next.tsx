import { links } from '@/content/leefest'

const since = [
  {
    name: 'Wildkind',
    text: 'Lee Denny and Jules Lowe’s company, home to Camp Wildfire for adults and Camp Kindling for families.',
    href: links.wildkind,
    label: 'wildkind.co.uk',
  },
  {
    name: 'Lee Denny',
    text: 'Work since LeeFest, and what is happening now.',
    href: links.leeDenny,
    label: 'leedenny.com',
  },
]

/** Hands over to neverworld.co.uk, which tells the story from 2016 and links back here. */
export default function Next() {
  return (
    <footer className="wrap pb-14 pt-20 lg:pt-32">
      <div className="split">
        <h2 className="text-title">What came next</h2>
        <div>
          <p className="max-w-[24ch] text-display font-medium">
            In 2016 we moved to a new farm in Kent and started again, bigger and stranger. That story is Neverworld.
          </p>
          <a href={links.neverworld} className="link mt-8 inline-block py-2 text-title font-medium">
            Carry on at Neverworld
          </a>
        </div>
      </div>
      <div className="split mt-20 border-t border-ink pt-6 lg:mt-32">
        <h2>And since</h2>
        <ul className="grid gap-10 sm:grid-cols-2">
          {since.map((item) => (
            <li key={item.name}>
              <h3>{item.name}</h3>
              <p className="mt-1 max-w-sm text-quiet">{item.text}</p>
              <a href={item.href} className="link mt-2 inline-block py-2">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
