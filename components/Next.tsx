import { links } from '@/content/leefest'

const next = [
  {
    name: 'Neverworld',
    text: 'The name the festival took in December 2017. It ran in 2018 and 2019.',
    href: links.neverworld,
    label: 'neverworld.co.uk',
  },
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

export default function Next() {
  return (
    <footer className="wrap pb-14">
      <div className="split border-t border-ink pt-6">
        <h2 className="text-title">What came next</h2>
        <ul className="grid gap-10 sm:grid-cols-3">
          {next.map((item) => (
            <li key={item.name}>
              <h3>{item.name}</h3>
              <p className="mt-1 text-quiet">{item.text}</p>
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
