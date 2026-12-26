import Image from 'next/image'
import { photos } from '@/content/leefest'
import Picture from './Picture'

/** The same festival ten years apart: from its first stage, and of its last. */
export default function Hero() {
  return (
    <header className="wrap grid gap-x-6 gap-y-10 pb-20 pt-7 md:grid-cols-[1fr_2.6fr] lg:pb-32 lg:pt-9">
      <Image src="/leefest-logo.png" alt="LeeFest" width={1241} height={900} priority sizes="(min-width: 1024px) 200px, 128px" className="h-auto w-32 lg:w-[12.5rem]" />

      <div>
        <h1 className="max-w-[20ch] text-display">We were told not to have a house party, so we had a festival.</h1>
        <p className="mt-6 max-w-xl text-lead">LeeFest, 2006 to 2017. Eleven festivals, from a back garden in Beckenham to a farm in Kent.</p>
      </div>

      <div className="w-2/3 self-end md:w-full">
        <Picture photo={photos.gardenFromStage} sizes="(min-width: 768px) 27vw, 66vw" priority />
      </div>
      <Picture photo={photos.fireworks2017} sizes="(min-width: 768px) 70vw, 100vw" priority />
    </header>
  )
}
