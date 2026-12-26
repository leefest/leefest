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

/** Start near the right quality instead of climbing up from a blurred picture. */
function firstGuessAtSpeed() {
  const connection = (navigator as Navigator & { connection?: { downlink?: number; saveData?: boolean } }).connection
  if (connection?.saveData) return 500_000
  return connection?.downlink ? connection.downlink * 700_000 : 2_500_000
}

/** Only the still loads with the page. The film arrives when someone presses play. */
export default function Film({ poster }: { poster: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const hls = useRef<Hls | null>(null)
  const address = useRef<Address | null>(null)
  const triedHls = useRef(false)
  const [state, setState] = useState<'still' | 'loading' | 'playing' | 'failed'>('still')

  const prepare = useCallback(async () => {
    const soon = Date.now() / 1000 + 60 * 60
    if (!address.current || address.current.expires < soon) address.current = await fetchAddress()
    return address.current.src
  }, [])

  // iPhones only allow sound if the film starts straight after the tap, so have its address ready.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        watcher.disconnect()
        prepare().catch(() => {})
      },
      { rootMargin: '600px' },
    )
    if (frame.current) watcher.observe(frame.current)
    return () => {
      watcher.disconnect()
      hls.current?.destroy()
    }
  }, [prepare])

  const fail = useCallback(() => {
    hls.current?.destroy()
    hls.current = null
    address.current = null
    setState('failed')
  }, [])

  const loadWithHls = useCallback(
    async (element: HTMLVideoElement, src: string) => {
      const { default: Player } = await import('hls.js')
      if (!Player.isSupported()) return false
      const player = new Player({ capLevelToPlayerSize: true, abrEwmaDefaultEstimate: firstGuessAtSpeed() })
      hls.current?.destroy()
      hls.current = player
      player.on(Player.Events.ERROR, (_, data) => {
        if (data.fatal) fail()
      })
      player.loadSource(src)
      player.attachMedia(element)
      return true
    },
    [fail],
  )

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
    setState('loading')
    triedHls.current = false
    try {
      const ready = address.current && address.current.expires > Date.now() / 1000 + 60 * 60
      const src = ready ? address.current!.src : await prepare()
      if (playsAdaptiveVideo(element)) element.src = src
      else {
        triedHls.current = true
        if (!(await loadWithHls(element, src))) element.src = src
      }
      element.focus({ preventScroll: true })
      await start(element)
    } catch {
      fail()
    }
  }

  /** If the browser's own player can't open the film, try hls.js before giving up. */
  async function recover() {
    const element = video.current
    if (state === 'still' || state === 'failed' || !element) return
    if (triedHls.current || !address.current) return fail()
    triedHls.current = true
    try {
      if (await loadWithHls(element, address.current.src)) await start(element)
      else fail()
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
