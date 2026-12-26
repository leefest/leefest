import Image from 'next/image'
import { photos } from '@/content/leefest'
import Picture from './Picture'

/** Opens as small as the festival did. The page widens from here. */
export default function Hero() {
  return (
    <header className="wrap split pb-20 pt-7 lg:pb-32 lg:pt-10">
      <Image src="/leefest-logo.png" alt="LeeFest" width={1241} height={900} priority sizes="(min-width: 1024px) 200px, 128px" className="h-auto w-32 lg:w-[12.5rem]" />
      <div>
        <h1 className="max-w-[17ch] text-opening">We were told not to have a house party, so we had a festival.</h1>
        <p className="mt-7 max-w-xl text-lead">LeeFest, 2006 to 2015. Nine festivals, from a back garden in Beckenham to a farm in Bromley, and then a film about it.</p>
        <div className="mt-14 max-w-[38rem] pr-[24%] sm:pr-0 lg:mt-20">
          <Picture photo={photos.gardenFromStage} sizes="(min-width: 640px) 608px, 75vw" priority />
        </div>
      </div>
    </header>
  )
}
