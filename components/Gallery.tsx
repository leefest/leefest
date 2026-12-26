import { photos } from '@/content/leefest'
import Picture from './Picture'

const half = '(min-width: 768px) 48vw, 95vw'
const third = '(min-width: 768px) 32vw, 95vw'

export default function Gallery() {
  return (
    <section className="wrap section" aria-label="Photographs">
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-6">
        <div className="md:col-span-4">
          <Picture photo={photos.hands2014} sizes="(min-width: 768px) 64vw, 95vw" />
        </div>
        <div className="self-end md:col-span-2">
          <Picture photo={photos.koala2012} sizes={third} />
        </div>
        <div className="md:col-span-3">
          <Picture photo={photos.guitars2013} sizes={half} />
        </div>
        <div className="md:col-span-3">
          <Picture photo={photos.bubbles2013} sizes={half} />
        </div>
        <div className="self-end md:col-span-2">
          <Picture photo={photos.sunset2014} sizes={third} />
        </div>
        <div className="md:col-span-4">
          <Picture photo={photos.fire2016} sizes="(min-width: 768px) 64vw, 95vw" />
        </div>
      </div>
    </section>
  )
}
