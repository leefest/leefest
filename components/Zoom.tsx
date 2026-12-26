'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Photo } from '@/content/leefest'

type Props = {
  photo: Photo
  sizes: string
  priority?: boolean
}

/** An image that opens full size in a native dialog (Escape and focus come free). */
export default function Zoom({ photo, sizes, priority }: Props) {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const image = { src: photo.src, width: photo.width, height: photo.height, alt: photo.alt }

  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge: ${photo.caption}`} className="block w-full cursor-zoom-in">
        <Image {...image} sizes={sizes} priority={priority} className="h-auto w-full" />
      </button>
      {open && (
        <dialog
          ref={dialog}
          aria-label={photo.caption}
          onClose={() => setOpen(false)}
          onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
          className="m-auto max-h-none max-w-none bg-transparent text-paper"
        >
          <figure style={{ width: `min(92vw, ${(photo.width / photo.height) * 82}svh)` }}>
            <Image {...image} sizes="92vw" loading="eager" className="h-auto w-full" />
            <figcaption className="mt-3 flex items-start justify-between gap-6 text-sm">
              <span>
                {photo.caption}. {photo.credit}
              </span>
              <button type="button" onClick={() => dialog.current?.close()} className="-mt-2 min-h-11 shrink-0 underline underline-offset-4">
                Close
              </button>
            </figcaption>
          </figure>
        </dialog>
      )}
    </>
  )
}
