# Notes for Claude

Read `README.md` first. This is a public archive of a real festival made by real people, so accuracy matters more than polish.

- Facts live in `content/leefest.ts` and `content/press.ts`. Never add a date, number, act, award or quote without a source, and record the source beside it. If sources disagree, use the safest wording and note the conflict.
- Wikipedia is wrong about some LeeFest dates. The first festival was 3 August 2006 (original poster), and 2012 was 29 and 30 June.
- Credit is shared. The five co-founders are always listed together, alphabetically by surname, at the same size. Do not describe LeeFest as one person's work. They are the only people credited by name for making it, so do not add a wider crew list.
- Do not give anyone’s age. Published headlines and quotes stay as printed.
- Write “Julia Lowe”, not “Jules”.
- Captions say what a photo shows. Do not add photographer credits anywhere on the site. Do not use photos in which children can be identified.
- Nothing appears twice on this site. The press page links to picture files instead of showing pictures already on the front page. Repeats between this site and neverworld.co.uk or leedenny.com are fine.
- Do not publish addresses, phone numbers, email addresses or anything from private messages.
- Never add the 2015 film file to this repository, which is public. It lives on Mux and plays only on leefest.com.
- Use names or "they" for people unless you have been told their pronouns.
- The page grows with the festival: small snapshots for the garden, full width by 2014 and the 2015 film. Keep that when adding years or images.
- The story here ends in 2015 with the Android advert and hands over to neverworld.co.uk, which has everything from 2016. Do not add 2016 or later years, acts, awards or press. Keep the shared `@id`s in `app/layout.tsx`.
- The live address is https://leefest.com. Use it without www; the www version redirects to it.
- The design is black ink on white paper, like the logo. Let the posters and photographs supply the colour. No coloured panels, novelty type or jokes in headings.
- The site speaks as “we”, the group of friends who made the festival, in the voice LeeFest used at the time: modest, resourceful, dry and warm. The team’s own words for it in 2012 were energetic, creative, resourceful, approachable, modest and confident. Short sentences, real details, no hype. The humour comes from what happened, not from jokes.
- British English.
- Before opening a pull request, run `npm run typecheck` and `npm run build`, and look at the page at phone and desktop widths. `main` is the live site.
