import { earlyActs } from '@/content/leefest'

export default function EarlyActs() {
  return (
    <section className="wrap section split" aria-labelledby="acts">
      <div>
        <h2 id="acts" className="text-title">
          Early appearances
        </h2>
        <p className="mt-4 max-w-xs text-quiet">Some of the acts who played LeeFest before most people had heard them.</p>
      </div>
      <table className="w-full text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">Act</th>
            <th scope="col">Played LeeFest</th>
            <th scope="col">What followed</th>
          </tr>
        </thead>
        <tbody>
          {earlyActs.map((act) => (
            <tr key={act.name} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-rule py-4 sm:table-row sm:py-0 sm:[&>*]:py-4">
              <th scope="row" className="text-title font-medium sm:w-2/5">
                {act.name}
              </th>
              <td className="tabular-nums sm:w-24">{act.year}</td>
              <td className="col-span-2 text-quiet">{act.then}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
