/**
 * Every fact on the site lives in this file. Edit here, not in the components.
 *
 * Please keep it honest: each entry has a `source` note. If you add or change
 * a date, number, act or quote, note where it came from.
 */

export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
}

const ARCHIVE = 'LeeFest archive'

const photo = (
  file: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  credit: string = ARCHIVE
): Photo => ({ src: `/photos/${file}.jpg`, width, height, alt, caption, credit })

export const photos = {
  goldenStage: photo('2014-golden-stage', 2000, 1333, 'The backs of a crowd in front of a stage lit in gold', 'Main stage from the crowd, 2014', 'Lou Humphreys'),
  gardenFromStage: photo('2007-garden-from-stage', 604, 453, 'View over a drum kit to people sitting on the lawn of a leafy back garden', 'From the stage, back garden, 2007'),
  gardenNight: photo('2006-garden-night', 800, 521, 'Two guitarists playing on a dark garden stage, blurred with movement', 'The first LeeFest after dark, 2006'),
  gardenStage: photo('2007-garden-stage', 450, 600, 'A group in red T-shirts on a small covered stage in a back garden', 'The crew on the garden stage, 2007'),
  main2008: photo('2008-main-stage', 800, 600, 'A crowd at dusk in front of a small outdoor stage with a green canopy', 'Main stage at dusk, 2008'),
  beach2009: photo('2009-beach', 800, 534, 'Two people in lifeguard outfits playing volleyball on sand by the main stage', 'Beach volleyball in Beckenham, 2009'),
  friends2010: photo('2010-friends', 800, 533, 'Five smiling people by the main stage, one in a hi-vis vest', 'By the main stage, first year at the farm, 2010'),
  build2011: photo('2011-build', 1600, 1200, 'Two people unloading a truck, one in a T-shirt reading: LeeFest is what happens when your parents go away', 'Unloading. The T-shirt reads “LeeFest is what happens when your parents go away”, 2011'),
  main2012: photo('2012-main-stage', 800, 533, 'People sitting on the grass in front of the main stage', 'Main stage, 2012'),
  koala2012: photo('2012-koala-dj', 800, 533, 'A DJ in a koala onesie seen from behind, playing to a full tent', 'DJ in a koala suit, 2012'),
  main2013: photo('2013-main-stage', 640, 427, 'A large seated crowd in the sun in front of the main stage', 'Main stage, 2013', 'Gem Redford'),
  bubbles2013: photo('2013-bubbles', 1600, 1068, 'Giant soap bubbles floating over people outside a tent', 'Bubbles, 2013', 'WardPics'),
  guitars2013: photo('2013-guitars', 1600, 1067, 'Three guitarists on the main stage in black and white', 'Main stage, 2013', 'WardPics'),
  hands2014: photo('2014-hands', 1600, 1067, 'Hands raised in silhouette against bright green light', 'Hands in the crowd, 2014', 'Lou Humphreys'),
  sunset2014: photo('2014-sunset', 800, 533, 'Sun setting behind the bar tent and flags', 'Sunset at Highams Hill Farm, 2014', 'Jaime González'),
  shoulders2014: photo('2014-shoulders', 1000, 667, 'Someone on shoulders with arms out, facing the lit main stage', 'Frightened Rabbit, 2014', 'Liam Bendell'),
  lianne2016: photo('2016-lianne', 1600, 1066, 'A woodland stage lit purple at night, with a scrapwood pirate town beside it', 'Lianne La Havas at The Neverland, 2016', 'Andrew Benge'),
  fire2016: photo('2016-fire', 1600, 1066, 'A fire breather sending up a column of flame in the dark', 'The Goldmine, 2016', 'Andrew Benge'),
  flamingos2017: photo('2017-flamingos', 1600, 1067, 'A flock of pink plastic flamingos on a small island in a woodland pond', 'Flamingos on the lake, The Neverland, 2017', 'Kate Darkins'),
  fireworks2017: photo('2017-fireworks', 1600, 1067, 'Fireworks shooting up either side of a packed main stage at night', 'Annie Mac, The Neverland, 2017', 'Kate Darkins'),
} satisfies Record<string, Photo>

const poster = (year: number, width: number, height: number, caption = `LeeFest ${year} poster`): Photo => ({
  src: `/posters/leefest-${year}.jpg`,
  width,
  height,
  alt: `Poster for LeeFest ${year}`,
  caption,
  credit: ARCHIVE,
})

export type Year = {
  year: number
  name?: string
  date: string
  place: string
  /** Drawn in the growth chart. Leave out if there is no reliable figure. */
  size?: { label: string; short: string; people: number; kind: 'attendance' | 'capacity' }
  text: string
  acts?: string[]
  poster?: Photo
  photo?: Photo
  source: string
}

export const years: Year[] = [
  {
    year: 2006,
    date: 'Thursday 3 August',
    place: 'A back garden in Beckenham',
    size: { label: 'About 150 people', short: 'About 150', people: 150, kind: 'attendance' },
    text: 'One afternoon and evening on a home-made stage. Friends booked the bands, made the MySpace page, did the sound and ran security. It raised £250 for Teenage Cancer Trust.',
    acts: ['Isobel', 'Jamo! at the Disco', 'Kyrill', 'Femme Fatale', 'James Bran', 'B>L<T', 'Grandpa Snail'],
    poster: poster(2006, 600, 410),
    photo: photos.gardenNight,
    source: 'Date and acts: original poster (3 August 2006 was a Thursday). Wikipedia gives 31 August, which is the 2007 date. £250: 2008 poster.',
  },
  {
    year: 2007,
    date: 'Friday 31 August',
    place: 'The same back garden',
    size: { label: '300 to 350 people', short: '300 to 350', people: 350, kind: 'attendance' },
    text: 'Two stages, a £5 ticket you printed at home, and a silent disco where you brought your own iPod. It raised £500 for Save the Children, and the garden was full.',
    acts: ['Dot By Miro', 'BLT', 'Pinero', 'Jade Fox', 'Daniel Peterson', 'November Criminals', 'Martyn Snow Band'],
    poster: poster(2007, 1400, 1970),
    photo: photos.gardenStage,
    source: 'Original poster and invite. £500: 2008 poster. Crowd: festival records say 300, Wikipedia 350.',
  },
  {
    year: 2008,
    date: 'Saturday 30 August',
    place: 'Mains Field, Hawksbrook Lane, Beckenham',
    size: { label: '500 to 600 people', short: '500 to 600', people: 600, kind: 'attendance' },
    text: 'The first proper field, opposite Langley Park School for Boys, put together in under a month. There was a main stage, a tent, a dance tent and a bouncy castle, and it raised around £500 for Age Concern.',
    acts: ['Linchpin', 'One Way to Kansas', 'The Skints', 'Southbound', 'Catfish Blue'],
    poster: poster(2008, 424, 600),
    photo: photos.main2008,
    source: 'Original poster; local newspaper report, 10 September 2008 (500 people, £500 for Age Concern, organisers Andy Denny, Lee Denny and Alex Brooks). Festival records and Wikipedia say 600 people.',
  },
  {
    year: 2009,
    date: 'Saturday 15 August',
    place: 'Hawksbrook Lane, Beckenham',
    size: { label: 'More than 1,000 people', short: 'Over 1,000', people: 1000, kind: 'attendance' },
    text: 'Three stages, more than 30 acts, a beach, and all profits to Kids Company. That winter it was named Best Grassroots Festival at the UK Festival Awards.',
    acts: ['The Holloways', 'Saving Aimee', 'Sam Isaac', 'The Xcerts', 'The Skints', 'A1 Bassline', 'Tomb Crew', 'Starsmith'],
    poster: poster(2009, 1400, 2100),
    photo: photos.beach2009,
    source: 'Original poster. Crowd: festival records range from 1,000 to 1,200; Wikipedia says 1,500, which was the capacity.',
  },
  {
    year: 2010,
    date: 'Saturday 14 August',
    place: 'Highams Hill Farm, Bromley',
    size: { label: 'About 2,000 people', short: 'About 2,000', people: 2000, kind: 'attendance' },
    text: 'A new home on a working farm and, for the first time, camping. Still non-profit, still supporting Kids Company, still run by volunteers.',
    acts: ['The Futureheads', 'Does It Offend You, Yeah?', 'The King Blues', 'Fenech-Soler', 'Hot Club de Paris', 'Johnny Foreigner', 'King Charles', 'Keston Cobblers Club', 'Starsmith', 'Jakwob'],
    poster: poster(2010, 1024, 1536),
    photo: photos.friends2010,
    source: 'Original poster; DIY review. Wikipedia lists Bastille for 2010, but they are not on the poster, so they are left out here.',
  },
  {
    year: 2011,
    date: '12 and 13 August',
    place: 'Highams Hill Farm',
    text: 'Two days for the first time. Louder Than War thought it felt “rather more like a village fete than a music festival, although in a good way”.',
    acts: ['British Sea Power', 'Young Knives', 'Get Cape. Wear Cape. Fly', 'Fenech-Soler', 'DJ Fresh', 'The Whip', 'Little Comets', 'Dutch Uncles', 'To Kill a King'],
    photo: photos.build2011,
    source: 'Louder Than War review, 17 August 2011; Wikipedia.',
  },
  {
    year: 2012,
    date: '29 and 30 June',
    place: 'Highams Hill Farm',
    size: { label: 'capacity 2,500', short: '2,500', people: 2500, kind: 'capacity' },
    text: 'The year it won Best Independent Festival at the AIM Independent Music Awards.',
    acts: ['Mystery Jets', 'Ghostpoet', 'Bastille', 'Slow Club', 'Summer Camp', 'Casiokids', 'Jakwob', 'Public Service Broadcasting', 'The Skints'],
    photo: photos.main2012,
    source: 'eFestivals, DIY and Clash. Wikipedia gives July, which is wrong.',
  },
  {
    year: 2013,
    date: '12 to 14 July',
    place: 'Highams Hill Farm',
    text: 'In 2013, 680 people backed the festival with more than £50,000 on Kickstarter. There was sand, sunshine and a brass band on the beach.',
    acts: ['Noisettes', 'Delphic', 'London Grammar', 'Clean Bandit', 'Public Service Broadcasting', 'King Charles', 'Stanton Warriors', 'The Skints'],
    photo: photos.main2013,
    source: 'urban75; Access All Areas, 6 May 2014 (Kickstarter).',
  },
  {
    year: 2014,
    date: '11 to 13 July',
    place: 'Highams Hill Farm',
    text: 'The last LeeFest at the farm.',
    acts: ['The Cribs', 'Frightened Rabbit', 'Dan le Sac vs Scroobius Pip', 'MØ', 'Years & Years', 'Young Fathers', 'Jack Garratt', 'Maribou State', 'Rae Morris', 'Krafty Kuts', 'Palace', 'The Magic Gang', 'Fickle Friends'],
    photo: photos.shoulders2014,
    source: 'eFestivals 2014.',
  },
  {
    year: 2015,
    date: 'A year off',
    place: 'No festival',
    text: 'The team took the summer off from LeeFest, and Lee started Camp Wildfire. In November the story of the garden was told in a national advert for Android.',
    source: 'eFestivals interview, 4 July 2016; The Drum, 13 November 2015.',
  },
  {
    year: 2016,
    name: 'LeeFest Presents: The Neverland',
    date: '28 to 30 July',
    place: 'Near Edenbridge, Kent',
    size: { label: 'capacity 5,000', short: '5,000', people: 5000, kind: 'capacity' },
    text: 'The return, on a wooded farm in Kent, rebuilt as three worlds: Skull Ridge, The Neverwoods and Mermaids Lagoon.',
    acts: ['Lianne La Havas', 'Circa Waves', 'Everything Everything', 'Ghostpoet', 'Roots Manuva', 'Shura', 'Little Simz', 'Loyle Carner', 'The 2 Bears', 'Submotion Orchestra'],
    poster: poster(2016, 1384, 2100, 'The Neverland, first line-up poster, 2016'),
    photo: photos.lianne2016,
    source: 'Original poster; KentOnline; eFestivals.',
  },
  {
    year: 2017,
    name: 'LeeFest Presents: The Neverland',
    date: '10 to 12 August',
    place: 'Near Edenbridge, Kent',
    size: { label: 'capacity 5,000', short: '5,000', people: 5000, kind: 'capacity' },
    text: 'The last festival to carry the LeeFest name. That December it was renamed Neverworld.',
    acts: ['Jake Bugg', 'Annie Mac', 'Slaves', 'Kae Tempest', 'Jungle (DJ set)', 'Wild Beasts', 'Maribou State'],
    photo: photos.flamingos2017,
    source: 'eFestivals 2017; KentOnline; Access All Areas, 13 December 2017 (rename).',
  },
]

/** Acts who played before the thing they are now best known for. */
export const earlyActs = [
  { name: 'Bastille', year: 2012, then: 'Pompeii came out the following February' },
  { name: 'London Grammar', year: 2013, then: 'Two months before their first album' },
  { name: 'Clean Bandit', year: 2013, then: 'Six months before Rather Be' },
  { name: 'Years & Years', year: 2014, then: 'Won the BBC Sound of 2015 the next January' },
  { name: 'Young Fathers', year: 2014, then: 'Won the Mercury Prize that autumn' },
  { name: 'Jack Garratt', year: 2014, then: 'BRITs Critics’ Choice for 2016' },
  { name: 'Loyle Carner', year: 2016, then: 'Six months before a first album' },
  { name: 'Little Simz', year: 2016, then: 'Won the Mercury Prize in 2022' },
]

export const awards = [
  { title: 'Best Grassroots Festival', by: 'UK Festival Awards', year: 2009 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2012 },
]

export const quotes = [
  {
    text: 'This is one of the best, no, THE best small festival we’ve done.',
    by: 'The Holloways, on stage, 2009',
  },
  {
    text: 'A very friendly, non-corporate affair with a big heart and a lot of enthusiasm.',
    by: 'urban75, 2013',
    href: 'https://www.urban75.org/blog/photos-of-leefest-2013-a-small-but-perfectly-formed-non-profit-festival-in-the-south-of-england/',
  },
  {
    text: 'Hats off to you! That’s the sort of direct action we need in the current live music scene.',
    by: 'Steve Lamacq, BBC Radio 1',
  },
]

export const coverage = ['The Guardian', 'BBC Radio 1', 'BBC 6 Music', 'ITV National News', 'London Tonight', 'Time Out', 'Metro', 'DIY', 'Clash']

/** Alphabetical by surname, always together and always the same size. */
export const founders = ['Alex Brooks', 'Andy Denny', 'Lee Denny', 'David Hayes', 'Rich LeGate']

export const alsoCredited = [
  { name: 'Luke Jackson', note: 'Won the My Generation Award at the Total Production International Awards for LeeFest, aged 19.' },
  { name: 'Julia “Jules” Lowe', note: 'First played LeeFest with Keston Cobblers Club, then became its creative director.' },
  { name: 'Chris Meredith', note: 'Booked the line-ups and became a director of the festival. Chris died in September 2019.' },
  { name: 'Finlay Dow-Smith', note: 'Played the very first LeeFest, and came back as Starsmith.' },
  { name: 'Squib Swain', note: 'Artist liaison in the early field years, and visuals in the garden in 2007.' },
  { name: 'Sophie Howe, Ali Monk, Sophie Sandham and James Wallace', note: 'The 2017 team, with Sophie Sandham on sustainability, Ali on traders and James on marketing.' },
]

export const photographers = ['Liam Bendell', 'Andrew Benge', 'Kate Darkins', 'Jaime González', 'Lou Humphreys', 'Gem Redford', 'WardPics']

export const film = {
  youtubeId: 'fJSOIvMmBTs',
  title: 'Android: LeeFest (2015)',
}

export const links = {
  neverworld: 'https://neverworld.co.uk',
  leeDenny: 'https://leedenny.com',
  wildkind: 'https://wildkind.co.uk',
}
