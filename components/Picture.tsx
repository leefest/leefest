import type { Photo } from '@/content/leefest'
import Zoom from './Zoom'

type Props = {
  photo: Photo
  sizes: string
  priority?: boolean
}

/** A photo with its caption. */
export default function Picture({ photo, sizes, priority }: Props) {
  return (
    <figure>
      <Zoom photo={photo} sizes={sizes} priority={priority} />
      <figcaption className="caption">
        {photo.caption}
      </figcaption>
    </figure>
  )
}
