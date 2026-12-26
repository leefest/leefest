import { createPrivateKey, sign } from 'node:crypto'
import { NextResponse } from 'next/server'
import { film } from '@/content/leefest'

/**
 * Hands the player a signed address for the film. Mux checks the signature, the
 * expiry and, through the restriction, that the request came from leefest.com.
 * The key pair is a Mux signing key, kept in the Vercel project settings.
 */
export const dynamic = 'force-dynamic'

const lifetime = 6 * 60 * 60

const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')

export function GET() {
  const keyId = process.env.MUX_SIGNING_KEY_ID?.trim()
  const key = process.env.MUX_SIGNING_KEY?.trim()
  const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }

  if (!keyId || !key) return NextResponse.json({ error: 'The film is not set up' }, { status: 503, headers })

  try {
    const expires = Math.floor(Date.now() / 1000) + lifetime
    const body = [
      encode({ alg: 'RS256', typ: 'JWT', kid: keyId }),
      encode({ sub: film.playbackId, aud: 'v', exp: expires, kid: keyId, playback_restriction_id: film.restrictionId }),
    ].join('.')
    // Mux gives the private key as a PEM file encoded in base64.
    const signature = sign('RSA-SHA256', Buffer.from(body), createPrivateKey(Buffer.from(key, 'base64'))).toString('base64url')
    return NextResponse.json({ src: `https://stream.mux.com/${film.playbackId}.m3u8?token=${body}.${signature}`, expires }, { headers })
  } catch {
    // Never let details of the key reach the page or the logs.
    console.error('The film address could not be signed. Check MUX_SIGNING_KEY.')
    return NextResponse.json({ error: 'The film is not available' }, { status: 500, headers })
  }
}
