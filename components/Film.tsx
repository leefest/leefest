'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type Hls from 'hls.js'

type Address = { src: string; expires: number }

async function fetchAddress(): Promise<Address> {
  const response = await fetch('/api/film', { cache: 'no-store' })
  if (!response.ok) throw new Error('No film address')
  return response.json()
}

/** Safari and every iPhone browser play adaptive video themselves. Other browsers use hls.js. */
function playsAdaptiveVideo(video: HTMLVideoElement) {
  const apple = 'WebKitPlaybackTargetAvailabilityEvent' in window || !('MediaSource' in window)
  return apple && video.canPlayType('application/vnd.apple.mpegurl') !== ''
}

const fullBuffer = 60

type Connection = { downlink?: number; saveData?: boolean }
const connection = () => (navigator as Navigator & { connection?: Connection }).connection
const savingData = () => Boolean(connection()?.saveData)

/** Start near the right quality instead of climbing up from a blurred picture. */
function firstGuessAtSpeed() {
  const downlink = connection()?.downlink
  if (savingData()) return 500_000
  return downlink ? downlink * 700_000 : 2_500_000
}

/**
 * Only the still loads with the page. Once the still is on screen the opening seconds are
 * fetched, so the film starts promptly, and the rest arrives when someone presses play.
 */
export default function Film({ poster }: { poster: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const hls = useRef<Hls | null>(null)
  const loading = useRef<Promise<void> | null>(null)
  const expires = useRef(0)
  const src = useRef('')
  const started = useRef(false)
  const triedHls = useRef(false)
  const [state, setState] = useState<'still' | 'loading' | 'playing' | 'failed'>('still')

  /** Forget everything loaded so far, so the next attempt starts afresh. */
  const reset = useCallback(() => {
    hls.current?.destroy()
    hls.current = null
    loading.current = null
    triedHls.current = false
  }, [])

  const fail = useCallback(() => {
    reset()
    if (started.current) setState('failed')
    started.current = false
  }, [reset])

  const loadWithHls = useCallback(
    async (element: HTMLVideoElement) => {
      triedHls.current = true
      const { default: Player } = await import('hls.js')
      if (!Player.isSupported()) throw new Error('This browser cannot play the film')
      const player = new Player({
        capLevelToPlayerSize: true,
        abrEwmaDefaultEstimate: firstGuessAtSpeed(),
        maxBufferLength: started.current ? fullBuffer : 4,
        maxMaxBufferLength: started.current ? fullBuffer : 4,
      })
      hls.current?.destroy()
      hls.current = player
      player.on(Player.Events.ERROR, (_, data) => {
        if (data.fatal) fail()
      })
      player.loadSource(src.current)
      player.attachMedia(element)
    },
    [fail],
  )

  /** Attach the film to the player. Safe to call twice. */
  const load = useCallback(() => {
    const element = video.current
    if (!element) return Promise.reject(new Error('No player'))
    // An address lasts six hours. Don't start on one that is about to run out.
    if (loading.current && expires.current < Date.now() / 1000 + 60 * 60 && expires.current > 0) reset()
    loading.current ??= (async () => {
      const address = await fetchAddress()
      expires.current = address.expires
      src.current = address.src
      if (playsAdaptiveVideo(element)) {
        element.preload = 'metadata'
        element.src = address.src
      } else await loadWithHls(element)
    })().catch((error) => {
      loading.current = null
      throw error
    })
    return loading.current
  }, [loadWithHls, reset])

  // iPhones only allow sound if the film starts straight after the tap, so have it ready.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        watcher.disconnect()
        if (!savingData()) load().catch(() => {})
      },
      { threshold: 0.25 },
    )
    if (frame.current) watcher.observe(frame.current)
    return () => {
      watcher.disconnect()
      reset()
    }
  }, [load, reset])

  async function start(element: HTMLVideoElement) {
    try {
      await element.play()
    } catch (error) {
      const name = error instanceof DOMException ? error.name : ''
      // If the browser wants another tap, show the film's own controls.
      if (name === 'NotAllowedError') setState('playing')
      // Loading problems are reported by the video itself, which may still have another way to play.
      else if (name !== 'AbortError' && name !== 'NotSupportedError') fail()
    }
  }

  async function play() {
    const element = video.current
    if (!element) return
    started.current = true
    setState('loading')
    element.focus({ preventScroll: true })
    const attached = element.src !== '' && loading.current && expires.current > Date.now() / 1000 + 60 * 60
    try {
      if (!attached) await load()
      if (hls.current) {
        hls.current.config.maxBufferLength = fullBuffer
        hls.current.config.maxMaxBufferLength = fullBuffer
      }
      await start(element)
    } catch {
      fail()
    }
  }

  /** If the browser's own player can't open the film, try hls.js before giving up. */
  async function recover() {
    const element = video.current
    if (!element || state === 'failed') return
    if (triedHls.current || !src.current) return fail()
    try {
      await loadWithHls(element)
      if (started.current) await start(element)
    } catch {
      fail()
    }
  }

  const covered = state === 'still' || state === 'failed'

  return (
    <div ref={frame} className="relative aspect-video max-h-[90svh] w-full overflow-hidden bg-ink">
      <video
        ref={video}
        controls={!covered}
        playsInline
        preload="none"
        tabIndex={covered ? -1 : 0}
        aria-hidden={covered}
        aria-label="Android’s 2015 advert about LeeFest"
        aria-describedby="film-description"
        onPlaying={() => setState('playing')}
        onError={recover}
        className="absolute inset-0 h-full w-full"
      />
      {state !== 'playing' && (
        <button
          type="button"
          onClick={play}
          disabled={state === 'loading'}
          aria-label={state === 'loading' ? 'Loading the film' : 'Play the film, with sound'}
          className="group absolute inset-0 h-full w-full text-paper focus-visible:outline-offset-[-8px]"
        >
          <Image src={poster} alt="" fill sizes="100vw" className="object-contain" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-ink/80 transition-colors group-hover:bg-ink sm:h-24 sm:w-24">
              {state === 'loading' ? (
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-paper border-t-transparent motion-reduce:animate-none" />
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1 h-7 w-7 sm:h-10 sm:w-10">
                  <path d="M6 3.5v17l14-8.5z" />
                </svg>
              )}
            </span>
          </span>
        </button>
      )}
      <p role="status" className={state === 'failed' ? 'absolute inset-x-0 bottom-0 bg-ink/80 px-4 py-3 text-center text-sm text-paper' : 'sr-only'}>
        {state === 'failed' ? 'The film didn’t load. Press play to try again.' : ''}
      </p>
    </div>
  )
}
