import { founders, links } from '@/content/leefest'

export default function People() {
  return (
    <section className="wrap section" aria-labelledby="people">
      <div className="split">
        <h2 id="people" className="text-title">
          Co-founders
        </h2>
        <div>
          <ul className="text-title font-medium">
            {founders.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-[36rem] text-quiet">With thanks to everyone who volunteered, and to the Denny family, whose garden it was.</p>
          <p className="mt-6 max-w-[36rem]">
            If you were there, have photos we haven’t seen, or are writing about LeeFest, we would love to hear from you.
          </p>
          <a href={`${links.leeDenny}/#contact`} className="link mt-2 inline-block py-2">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
