import Image from 'next/image'
import type { Photo } from '@/content/leefest'

/** A photograph given the whole width of the page. */
export default function FullBleed({ photo }: { photo: Photo }) {
  return (
    <figure>
      <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="100vw" className="h-auto w-full" />
      <figcaption className="wrap caption">
        {photo.caption}. {photo.credit}
      </figcaption>
    </figure>
  )
}
