import { years, type Year } from '@/content/leefest'
import Picture from './Picture'

function Media({ entry }: { entry: Year }) {
  const { poster, photo } = entry
  const sideBySide = poster && photo && poster.height > poster.width

  return (
    <div className={`grid items-start gap-6 ${sideBySide ? 'grid-cols-[4fr_5fr]' : ''}`}>
      {poster && <Picture photo={poster} sizes="(min-width: 1024px) 24vw, 45vw" />}
      {photo && <Picture photo={photo} sizes={sideBySide ? '(min-width: 1024px) 30vw, 50vw' : '(min-width: 1024px) 55vw, 95vw'} />}
    </div>
  )
}

export default function Years() {
  return (
    <section className="wrap section" aria-label="Year by year">
      <ol>
        {years.map((entry) => (
          <li
            key={entry.year}
            id={String(entry.year)}
            className="grid gap-x-10 gap-y-7 border-t border-ink pb-16 pt-5 md:grid-cols-[1fr_3fr] lg:grid-cols-[3fr_4fr_6fr] lg:pb-28"
          >
            <h2 className="text-display tabular-nums">{entry.year}</h2>

            <div className="max-w-lg lg:pt-3">
              {entry.name && <p className="font-medium">{entry.name}</p>}
              <p className="font-medium">{entry.date}</p>
              <p className="text-quiet">{entry.place}</p>
              <p className="mt-5">{entry.text}</p>
              {entry.acts && (
                <p className="mt-5 text-quiet">
                  <span className="text-ink">With </span>
                  {entry.acts.join(', ')}
                </p>
              )}
            </div>

            {(entry.poster || entry.photo) && (
              <div className="md:col-start-2 lg:col-start-3 lg:pt-3">
                <Media entry={entry} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
