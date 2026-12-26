import { film, lastYear } from '@/content/leefest'

/** The last chapter. The footer then hands over to Neverworld. */
export default function Ending() {
  return (
    <section className="wrap pt-6 lg:pt-12" aria-labelledby="2015">
      <h2 id="2015" className="-ml-[0.04em] text-[clamp(5rem,15vw,15rem)] leading-[0.95] tracking-[-0.045em] tabular-nums">
        {lastYear.year}
      </h2>
      <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-[2fr_3fr] lg:mt-10">
        <p className="text-lead font-medium">{lastYear.date}</p>
        <div className="max-w-[40rem]">
          <p className="text-lead">{lastYear.text}</p>
          <p className="mt-6 text-quiet">
            It was a one-minute film for Android’s “Be Together. Not the Same.” campaign, made by adam&amp;eveDDB and directed by Nicolas Jack Davies.
          </p>
          <a href={film.report} className="link mt-2 inline-block py-2">
            Read about the film at LBB Online
          </a>
        </div>
      </div>
    </section>
  )
}
