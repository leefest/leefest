import Film from '@/components/Film'
import { film, lastYear } from '@/content/leefest'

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
      <figure className="mt-12 lg:mt-16">
        <Film poster={film.poster} />
        <figcaption className="wrap caption">
          <p id="film-description" className="max-w-[44rem]">
            Android’s one-minute advert. It opens with a phone video of a parent setting off on holiday, then follows the festival from the back garden to the
            farm, set to music.
          </p>
          <p className="mt-2 max-w-[44rem]">
            From the “Be Together. Not the Same.” campaign, made by adam&amp;eveDDB and directed by Nicolas Jack Davies.{' '}
            <a href={film.report} className="link">
              Read about it at LBB Online
            </a>
          </p>
        </figcaption>
      </figure>
    </section>
  )
}
