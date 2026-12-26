import { founders } from '@/content/leefest'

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
        </div>
      </div>
    </section>
  )
}
