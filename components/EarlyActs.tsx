import { earlyActs, moreActs } from '@/content/leefest'

export default function EarlyActs() {
  return (
    <section className="wrap section split" aria-labelledby="acts">
      <div>
        <h2 id="acts" className="text-title">
          Early appearances
        </h2>
        <p className="mt-4 max-w-xs text-quiet">Where they were on our bill, and what they did next.</p>
      </div>
      <div>
        <ul>
          {earlyActs.map((act) => (
            <li key={act.name} className="grid gap-x-8 gap-y-2 border-t border-rule py-5 sm:grid-cols-[2fr_3fr]">
              <h3 className="text-title font-medium">{act.name}</h3>
              <div className="max-w-[36rem]">
                <p>{act.since}</p>
                <p className="mt-1 text-quiet">
                  {act.year}. {act.played}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="max-w-[44rem] border-t border-rule pt-5 text-quiet">
          <span className="text-ink">Also on the bill early: </span>
          {new Intl.ListFormat('en-GB').format(moreActs)}.
        </p>
      </div>
    </section>
  )
}
