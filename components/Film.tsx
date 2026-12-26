'use client'

import { useState } from 'react'
import { film } from '@/content/leefest'

/** Nothing is loaded from YouTube until someone presses play. */
export default function Film() {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="mt-12 lg:mt-16">
      <div className="aspect-video max-h-[90svh] w-full bg-ink text-paper">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
            title={film.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            className="size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="flex size-full items-center justify-center gap-4 text-lead underline-offset-8 hover:underline focus-visible:-outline-offset-8">
            <svg viewBox="0 0 24 28" className="h-6" aria-hidden="true">
              <path d="M1 1v26l22-13z" fill="currentColor" />
            </svg>
            Play the film
          </button>
        )}
      </div>
      <figcaption className="wrap caption">
        The one-minute film for Android’s “Be Together. Not the Same.” campaign, made by adam&amp;eveDDB and directed by Nicolas Jack Davies.{' '}
        <a className="link" href={`https://www.youtube.com/watch?v=${film.youtubeId}`}>
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  )
}
