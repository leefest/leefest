# leefest.com

The story of LeeFest, the festival that started in a back garden in 2006. One page, built with Next.js, TypeScript and Tailwind, hosted on Vercel.

## Run it

Needs Node 22 or later.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

Merging to `main` puts the site live. Every pull request gets its own preview link.

## Change the words, dates or photos

Nearly everything is in [`content/leefest.ts`](content/leefest.ts): years, line-ups, photos, awards, quotes and credits. Each year has a `source` note saying where its facts came from.

The press centre at `/press` takes its coverage and standard description from [`content/press.ts`](content/press.ts). The home page widens through three `eras`, set in `components/Eras.tsx`, and closes on 2015 in `components/Ending.tsx`.

## Where the story stops

This site covers 2006 to 2015. Everything from 2016 is on [neverworld.co.uk](https://neverworld.co.uk), which opens by linking back here. Each year’s line-up, artists, awards, posters and press live on one site only, so please don’t add 2016 or later here. The structured data in `app/layout.tsx` uses ids that both sites share.

- **Add a photo:** save a JPEG no more than 1,600 pixels wide in `public/photos/`, add it to `photos` with its real width and height, a description and the photographer's name, then use it in a year's `photos`.
- **Add a poster:** save it as `public/posters/leefest-YEAR.jpg` and add `poster: poster(YEAR, width, height)` to that year.

The posters for 2006 and 2008 have a home address, phone numbers and an email address painted out. Please keep it that way.

## Search engines

The Google `verification` code in `app/layout.tsx` and the `.txt` key in `public/` (Bing, through IndexNow) prove who owns the site. Please leave both in place.

## The 2015 film

The film is stored with Mux, not here, because this repository is public. `app/api/film/route.ts` signs a short-lived address for it and a Mux playback restriction limits it to leefest.com. That needs two secrets in the Vercel project settings, `MUX_SIGNING_KEY_ID` and `MUX_SIGNING_KEY`, both from a signing key made in the Mux dashboard. The film won't play on preview deployments or localhost.

## Still missing

- A clean scan of the 2007 and 2010 posters (the ones here are restored copies)
- The names of the photographers behind the pictures credited to "LeeFest archive"
