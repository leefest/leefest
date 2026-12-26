'use client'

import { useState } from 'react'
import { film } from '@/content/leefest'

/** Nothing is loaded from YouTube until someone presses play. */
export default function Film() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="bg-ink text-paper" aria-labelledby="film">
      <div className="wrap section split">
        <div>
          <h2 id="film" className="text-title">
            The Android film
          </h2>
          <p className="mt-5 max-w-sm">
            In November 2015 Android told the story of the garden in a one-minute film for its “Be Together. Not the Same.” campaign, made by adam&amp;eveDDB and directed by Nicolas Jack Davies.
          </p>
          <p className="mt-5">
            <a className="link" href={`https://www.youtube.com/watch?v=${film.youtubeId}`}>
              Watch on YouTube
            </a>
          </p>
        </div>
        <div className="aspect-video border border-paper/25">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
              title={film.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              className="size-full"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="flex size-full items-center justify-center gap-5 hover:bg-paper/5">
              <svg viewBox="0 0 24 28" className="h-10" aria-hidden="true">
                <path d="M1 1v26l22-13z" fill="currentColor" />
              </svg>
              <span className="text-title font-medium">Play the film</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
