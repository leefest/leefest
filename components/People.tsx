import { alsoCredited, founders, photographers } from '@/content/leefest'

export default function People() {
  return (
    <section className="wrap section" aria-labelledby="people">
      <div className="split">
        <h2 id="people" className="text-title">
          Founded by
        </h2>
        <ul className="text-display font-medium">
          {founders.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <div className="split mt-16 border-t border-ink pt-6 lg:mt-24">
        <h3 className="text-title">Made with</h3>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
          {alsoCredited.map((person) => (
            <div key={person.name}>
              <dt className="font-medium">{person.name}</dt>
              <dd className="mt-1 text-quiet">{person.note}</dd>
            </div>
          ))}
          <div>
            <dt className="font-medium">The volunteers</dt>
            <dd className="mt-1 text-quiet">Everyone who built it, ran it and cleared up afterwards, and the Denny family, whose garden it was.</dd>
          </div>
          <div>
            <dt className="font-medium">The photographers</dt>
            <dd className="mt-1 text-quiet">{new Intl.ListFormat('en-GB').format(photographers)}, and others whose names we are still tracing.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
