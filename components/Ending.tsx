import { lastYear } from '@/content/leefest'
import Film from './Film'

/** The last chapter. The film takes the full width of the page, then the footer hands over to Neverworld. */
export default function Ending() {
  return (
    <section className="pt-6 lg:pt-12" aria-labelledby="2015">
      <div className="wrap">
        <h2 id="2015" className="-ml-[0.04em] text-[clamp(5rem,15vw,15rem)] leading-[0.95] tracking-[-0.045em] tabular-nums">
          {lastYear.year}
        </h2>
        <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-[2fr_3fr] lg:mt-10">
          <p className="text-lead font-medium">{lastYear.date}</p>
          <p className="max-w-[40rem] text-lead">{lastYear.text}</p>
        </div>
      </div>
      <Film />
    </section>
  )
}
