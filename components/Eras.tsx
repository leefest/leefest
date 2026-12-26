import { eras, type Photo, type Year } from '@/content/leefest'
import Film from './Film'
import Picture from './Picture'

/** Each era is wider, and its years larger, than the one before. */
const scales: Record<string, { width: string; year: string; share: number }> = {
  garden: { width: 'pr-[24%] sm:max-w-[42rem] sm:pr-0', year: 'text-[clamp(1.75rem,2.4vw,2.25rem)]', share: 42 },
  field: { width: 'pr-[10%] sm:max-w-[56rem] sm:pr-0', year: 'text-[clamp(2.5rem,4.2vw,4rem)]', share: 60 },
  farm: { width: 'max-w-[78rem]', year: 'text-[clamp(3.5rem,7.5vw,7.25rem)]', share: 85 },
  neverland: { width: '', year: 'text-[clamp(5rem,15vw,15rem)]', share: 95 },
}

/** Images side by side at one height, whatever their shapes. Stacked on phones. */
function Row({ images, share }: { images: Photo[]; share: number }) {
  const ratios = images.map(({ width, height }) => width / height)
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0)

  return (
    <div className="flex flex-col gap-x-5 gap-y-8 sm:flex-row" style={{ maxWidth: `${total * 85}svh` }}>
      {images.map((image, index) => (
        <div key={image.src} className="min-w-0" style={{ flex: `${ratios[index]} 1 0%` }}>
          <Picture photo={image} sizes={`(min-width: 640px) ${Math.ceil((share * ratios[index]) / total)}vw, 95vw`} />
        </div>
      ))}
    </div>
  )
}

function Entry({ entry, scale }: { entry: Year; scale: (typeof scales)[string] }) {
  const images = [...(entry.poster ? [entry.poster] : []), ...(entry.photos ?? [])]
  const rows = images.length > 3 ? [images.slice(0, 2), images.slice(2)] : images.length ? [images] : []

  return (
    <li id={String(entry.year)} className="pt-14 first:pt-0 lg:pt-24 lg:first:pt-0">
      <h3 className={`${scale.year} -ml-[0.04em] leading-[0.95] tracking-[-0.045em] tabular-nums`}>{entry.year}</h3>
      <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-[2fr_3fr] lg:mt-7">
        <div>
          {entry.name && <p className="font-medium">{entry.name}</p>}
          <p className="font-medium">{entry.date}</p>
          <p className="text-quiet">{entry.place}</p>
          {entry.size && <p className="text-quiet">{entry.size}</p>}
        </div>
        <div className="max-w-[36rem]">
          <p>{entry.text}</p>
          {entry.acts && (
            <p className="mt-4 text-quiet">
              <span className="text-ink">With </span>
              {entry.acts.join(', ')}
            </p>
          )}
        </div>
      </div>
      {rows.length > 0 && (
        <div className="mt-8 space-y-8">
          {rows.map((row) => (
            <Row key={row[0].src} images={row} share={scale.share} />
          ))}
        </div>
      )}
      {entry.year === 2015 && <Film />}
    </li>
  )
}

export default function Eras() {
  return (
    <>
      {eras.map((era) => (
        <section key={era.name} className="wrap pb-24 lg:pb-40" aria-labelledby={era.scale}>
          <div className={scales[era.scale].width}>
            <h2 id={era.scale} className="mb-10 border-t border-ink pt-3 text-lead lg:mb-14">
              {era.name}
            </h2>
            <ol>
              {era.years.map((entry) => (
                <Entry key={entry.year} entry={entry} scale={scales[era.scale]} />
              ))}
            </ol>
          </div>
        </section>
      ))}
    </>
  )
}
