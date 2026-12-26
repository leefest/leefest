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
  paint2014: photo('2014-paint', 1800, 1201, 'A packed crowd throwing red, yellow and blue powder paint into the air in front of a big top and a giant painted palm tree', 'The paint fight, 2014'),
  gardenFromStage: photo('2007-garden-from-stage', 604, 453, 'View over a drum kit to people sitting on the lawn of a leafy back garden', 'From the stage, back garden, 2007'),
  gardenNight: photo('2006-garden-night', 800, 521, 'Two guitarists playing on a dark garden stage, blurred with movement', 'The first LeeFest after dark, 2006'),
  gardenStage: photo('2007-garden-stage', 450, 600, 'A group in red T-shirts on a small covered stage in a back garden', 'The crew on the garden stage, 2007'),
  main2008: photo('2008-main-stage', 800, 600, 'A crowd at dusk in front of a small outdoor stage with a green canopy', 'Main stage at dusk, 2008'),
  beach2009: photo('2009-beach', 800, 534, 'Two people in lifeguard outfits playing volleyball on sand by the main stage', 'Beach volleyball in Beckenham, 2009'),
  fromStage2010: photo('2010-from-stage', 800, 533, 'View past a drum kit and guitarists to a crowd filling the field in front of the main stage', 'From the main stage, first year at the farm, 2010'),
  build2011: photo('2011-build', 1600, 1200, 'Two people unloading a truck, one in a T-shirt reading: LeeFest is what happens when your parents go away', 'Unloading. The T-shirt reads “LeeFest is what happens when your parents go away”, 2011'),
  evening2012: photo('2012-evening', 800, 533, 'Low sun over a blue big top, with people crossing the field and someone in a straw hat taking a photo', 'Evening by the big top, 2012'),
  koala2012: photo('2012-koala-dj', 800, 533, 'A DJ in a koala onesie seen from behind, playing to a full tent', 'DJ in a koala suit, 2012'),
  main2013: photo('2013-main-stage', 640, 427, 'A large seated crowd in the sun in front of the main stage', 'Main stage, 2013', 'Gem Redford'),
  bubbles2013: photo('2013-bubbles', 1600, 1068, 'Giant soap bubbles floating over people outside a tent', 'Bubbles, 2013', 'WardPics'),
  noisettes2013: photo('2013-noisettes', 640, 427, 'A singer in a gold skirt silhouetted against the dusk, one arm out over the crowd', 'Noisettes, 2013'),
  scroobius2014: photo('2014-scroobius-pip', 1000, 667, 'Scroobius Pip at the edge of the stage at dusk, facing a crowd with their hands up', 'Scroobius Pip, 2014'),
  night2014: photo('2014-night', 1800, 1201, 'A crowd at night facing a brightly lit stage hung with LeeFest banners', 'Dan le Sac vs Scroobius Pip, main stage, 2014'),
  shoulders2014: photo('2014-shoulders', 1000, 667, 'Someone on shoulders with arms out, facing the lit main stage', 'Frightened Rabbit, 2014', 'Liam Bendell'),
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
  date: string
  place: string
  /** How big it was, in a phrase. Leave out if there is no reliable figure. */
  size?: string
  text: string
  acts?: string[]
  poster?: Photo
  photos?: Photo[]
  source: string
}

const years: Year[] = [
  {
    year: 2006,
    date: 'Thursday 3 August',
    place: 'A back garden in Beckenham',
    size: 'About 150 people. No Portaloos.',
    text: 'The line-up was booked within hours of the car leaving the drive. The stage came from school, in exchange for a crate of ale for the caretaker. None of us could drive, so we wheeled it a mile home in shopping trolleys. Steve ran the door and charged the people from the council £3 each to come in. We raised £250 for Teenage Cancer Trust.',
    acts: ['Isobel', 'Jamo! at the Disco', 'Kyrill', 'Femme Fatale', 'James Bran', 'B>L<T', 'Grandpa Snail'],
    poster: poster(2006, 600, 410),
    photos: [photos.gardenNight],
    source: 'Date and acts: original poster (3 August 2006 was a Thursday). Wikipedia gives 31 August, which is the 2007 date. £250: 2008 poster. Stage, trolleys and Steve: the festival’s own history, 2012. No Portaloos: the festival’s own history, 2009. The poster says West Wickham; Lee Denny confirmed Beckenham, 26 December 2026.',
  },
  {
    year: 2007,
    date: 'Friday 31 August',
    place: 'The same back garden',
    size: '300 to 350 people. One Portaloo.',
    text: 'We were allowed to do it again. Two stages this time, a £5 ticket you printed at home, a silent disco where you brought your own iPod, and one toilet craned onto the drive. We raised £500 for Save the Children, and were then turfed out of the garden for good.',
    acts: ['Dot By Miro', 'BLT', 'Pinero', 'Jade Fox', 'Daniel Peterson', 'November Criminals', 'Martyn Snow Band'],
    poster: poster(2007, 1400, 1970),
    photos: [photos.gardenStage],
    source: 'Original poster and invite. £500: 2008 poster. Crowd: 300 in the 2009 history, 350 in the 2012 history. Portaloo and leaving the garden: the festival’s own history, 2009 and 2012.',
  },
  {
    year: 2008,
    date: 'Saturday 30 August',
    place: 'Mains Field, Hawksbrook Lane, Beckenham',
    size: '500 to 600 people. Six Portaloos.',
    text: 'Our old headmaster lent us a playing field, and we had a month to fill it. That meant a licence, fencing, lights, and a bouncy castle. We raised around £500 for Age Concern. It was still very, very DIY.',
    acts: ['Linchpin', 'One Way to Kansas', 'The Skints', 'Southbound', 'Catfish Blue'],
    poster: poster(2008, 424, 600),
    photos: [photos.main2008],
    source: 'Original poster; local newspaper report, 10 September 2008 (500 people, £500 for Age Concern, organisers Andy Denny, Lee Denny and Alex Brooks). The festival’s own 2009 history says over 600 people, and supplies the Portaloos and “very, very DIY”. The headmaster: its 2012 history.',
  },
  {
    year: 2009,
    date: 'Saturday 15 August',
    place: 'Hawksbrook Lane, Beckenham',
    size: 'More than 1,000 people. Fourteen Portaloos.',
    text: 'A few of us put in our savings to book professional artists for the first time. We built a beach, and the profits went to Kids Company. That winter we sat in the cheap seats at the UK Festival Awards and heard our name read out. Rich and Lee went up to collect it, piggyback most of the way.',
    acts: ['The Holloways', 'Saving Aimee', 'Sam Isaac', 'The Xcerts', 'The Skints', 'A1 Bassline', 'Tomb Crew', 'Starsmith'],
    poster: poster(2009, 1400, 2100),
    photos: [photos.beach2009],
    source: 'Original poster. Crowd: festival records range from 1,000 to 1,200; Wikipedia and StandOut (1 March 2010) say 1,500, which was the capacity. Savings and awards night: the festival’s own history, 2012. Portaloos: its 2009 history.',
  },
  {
    year: 2010,
    date: 'Saturday 14 August',
    place: 'Highams Hill Farm, Bromley',
    size: 'About 2,000 people.',
    text: 'Too loud for Beckenham, we went looking for a farmer who would have us. The council took some persuading, so we read up on licensing law and the physics of noise, and got our licence. There was room for camping at last.',
    acts: ['The Futureheads', 'Does It Offend You, Yeah?', 'The King Blues', 'Fenech-Soler', 'Hot Club de Paris', 'Johnny Foreigner', 'King Charles', 'Keston Cobblers Club', 'Starsmith', 'Jakwob'],
    poster: poster(2010, 1024, 1536),
    photos: [photos.fromStage2010],
    source: 'Original poster; DIY review. Wikipedia lists Bastille for 2010, but they are not on the poster, so they are left out here. Noise, farm and licence: the festival’s own history, 2012.',
  },
  {
    year: 2011,
    date: '12 and 13 August',
    place: 'Highams Hill Farm',
    text: 'The week we opened, there were riots across London and we could see the smoke from the site. The police and the council let us go ahead. The people who came, and the way they were with each other, restored our faith. Louder Than War thought it felt “rather more like a village fete than a music festival, although in a good way”.',
    acts: ['British Sea Power', 'Young Knives', 'Get Cape. Wear Cape. Fly', 'Fenech-Soler', 'DJ Fresh', 'The Whip', 'Little Comets', 'Dutch Uncles', 'Public Service Broadcasting', 'To Kill a King'],
    poster: poster(2011, 1400, 1972),
    photos: [photos.build2011],
    source: 'Original poster; Louder Than War review, 17 August 2011; Wikipedia. The poster says Warlingham, which is the farm’s postal town; the farm is in the borough of Bromley. The riots: the festival’s own history, 2012, which says two days before opening. The nearest rioting, in Croydon and Bromley, was on 8 August, four days before, so the text says that week.',
  },
  {
    year: 2012,
    date: '29 and 30 June',
    place: 'Highams Hill Farm',
    text: 'We decided to stop growing for a while and make it better instead. That year LeeFest won Best Independent Festival at the AIM Independent Music Awards.',
    acts: ['Mystery Jets', 'Ghostpoet', 'Bastille', 'Slow Club', 'Summer Camp', 'Casiokids', 'Jakwob', 'Public Service Broadcasting', 'The Skints'],
    poster: poster(2012, 1400, 1977),
    photos: [photos.evening2012, photos.koala2012],
    source: 'Original poster; eFestivals, DIY and Clash. Wikipedia gives July, which is wrong. No size is given because the sources disagree: the festival’s own history says a capacity of 2,500, eFestivals says 2,000 a day. The decision not to grow: the festival’s own history, January 2012.',
  },
  {
    year: 2013,
    date: '12 to 14 July',
    place: 'Highams Hill Farm',
    text: 'We wanted to stay independent, so we asked the people who came. On Kickstarter, 680 of them put in more than £50,000, and 160 joined the Campfire Cabinet to help decide what we did next. The Skints, who had been on the bill in our first field, were top of the bill on the Sunday.',
    acts: ['Noisettes', 'Delphic', 'London Grammar', 'Clean Bandit', 'Public Service Broadcasting', 'King Charles', 'Stanton Warriors', 'The Skints'],
    poster: poster(2013, 1400, 1807),
    photos: [photos.main2013, photos.bubbles2013, photos.noisettes2013],
    source: 'Original posters, 2008 and 2013; eFestivals 2013 (Sunday headliner); urban75; Access All Areas, 6 May 2014 (Kickstarter).',
  },
  {
    year: 2014,
    date: '11 to 13 July',
    place: 'Highams Hill Farm',
    text: 'Our fifth year at Highams Hill, and the last. Several of the names lower down the poster did not stay there long.',
    acts: ['The Cribs', 'Frightened Rabbit', 'Dan le Sac vs Scroobius Pip', 'MØ', 'Years & Years', 'Young Fathers', 'Jack Garratt', 'Maribou State', 'Rae Morris', 'Krafty Kuts', 'Palace', 'The Magic Gang', 'Fickle Friends'],
    poster: poster(2014, 1400, 1980),
    photos: [photos.night2014, photos.scroobius2014, photos.shoulders2014],
    source: 'Original poster; eFestivals 2014.',
  },
  {
    year: 2015,
    date: 'A year off',
    place: 'No festival',
    text: 'We were all volunteers, most of us with full-time jobs, and the festival had grown faster than any of us expected. So we took a summer off. Then Android made an advert about the garden, and that November it was on television.',
    source: 'The Drum, 13 November 2015 (the advert); the festival’s own announcement plan, January 2015 (volunteers and jobs); eFestivals interview, 4 July 2016 (year off).',
  },
]

/** The page gets wider with each of these, as the festival did. 2015 is the ending. */
export const eras = [
  { name: 'The garden', scale: 'garden', from: 2006, to: 2007 },
  { name: 'The field', scale: 'field', from: 2008, to: 2009 },
  { name: 'The farm', scale: 'farm', from: 2010, to: 2014 },
].map((era) => ({ ...era, years: years.filter(({ year }) => year >= era.from && year <= era.to) }))

export const lastYear = years[years.length - 1]

/**
 * Chosen by how well known they are now, not by where they were on the poster.
 * `played` says "On the bill" where the running order or poster lists them but we
 * have not found a review of the set. Sources: eFestivals line-ups, published
 * reviews and the festival's own stage times; later facts from the Official
 * Charts, the Mercury Prize, the BRITs and Wikipedia, checked December 2026.
 */
export const earlyActs = [
  { name: 'Bastille', year: 2012, played: 'Saturday afternoon, main stage', since: 'Three number one albums and a BRIT Award. Pompeii came out eight months later.' },
  { name: 'London Grammar', year: 2013, played: 'Saturday, around dusk', since: 'First album out that September. Two number ones since.' },
  { name: 'Clean Bandit', year: 2013, played: 'Sunday', since: 'Rather Be was a number one six months later, and won a Grammy. Three more number ones followed.' },
  { name: 'Years & Years', year: 2014, played: 'Saturday, third from the top', since: 'BBC Sound of 2015 the next January, then a number one single and two number one albums.' },
  { name: 'MØ', year: 2014, played: 'Saturday, second from the top', since: 'Lean On, a year later, was one of the best-selling songs in the world.' },
  { name: 'Public Service Broadcasting', year: '2011, 2012 and 2013', played: 'On the bill, starting two years before their first album', since: 'Three top five albums, two BBC Proms, and Alexandra Palace in 2026.' },
  { name: 'Young Fathers', year: 2014, played: 'On the bill, Friday, Lava Lounge', since: 'Won the Mercury Prize that October. Scored 28 Years Later.' },
]

/** On the bill early, in the order they appeared. Same sources as above. */
export const moreActs = [
  'Starsmith (2009)',
  'Jack Garratt (2014)',
  'Maribou State (2014)',
  'Palace (2014)',
]

export type Award = { title: string; by: string; year: number }

/**
 * 2009: NME, November 2009. 2012: The Line of Best Fit, 29 October 2012.
 * Awards from 2016 onwards are on neverworld.co.uk.
 */
export const awards: Award[] = [
  { title: 'Grass Roots Festival Award', by: 'UK Festival Awards', year: 2009 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2012 },
]

/**
 * 2009: the festival's press release. 2012: Festival Kidz. 2013: The Quietus
 * (AIM) and Access All Areas (line-up). 2014: DIY.
 */
export const nominations: Award[] = [
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2014 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2013 },
  { title: 'Best Line-Up', by: 'UK Festival Awards', year: 2013 },
  { title: 'Best Line-Up', by: 'UK Festival Awards', year: 2012 },
  { title: 'Best Small Festival', by: 'UK Festival Awards', year: 2009 },
  { title: 'Best Toilets', by: 'UK Festival Awards', year: 2009 },
]

/** Given to one of us rather than all of us. Flavour, December 2012. */
export const personalAwards: (Award & { to: string })[] = [
  { title: 'Achievement Through the Arts', by: 'Spirit of London Awards', year: 2012, to: 'Lee Denny' },
]

export const quotes = [
  {
    text: 'A gem in the abundance of corporate and plain old boring festivals.',
    by: 'Clash, 2012',
    href: 'https://www.clashmusic.com/live/leefest-2012/',
  },
  {
    text: 'A very friendly, non-corporate affair with a big heart and a lot of enthusiasm.',
    by: 'urban75, 2013',
    href: 'https://www.urban75.org/blog/photos-of-leefest-2013-a-small-but-perfectly-formed-non-profit-festival-in-the-south-of-england/',
  },
  {
    text: 'This is one of the best, no, THE best small festival we’ve done.',
    by: 'The Holloways, on stage, 2009',
  },
]

/** Each of these is in content/press.ts. */
export const coverage = ['BBC News', 'The Guardian', 'ITV News', 'Xfm', 'Campaign', 'Time Out', 'Louder Than War', 'DIY', 'the Financial Times']

/** Alphabetical by surname, always together and always the same size. */
export const founders = ['Alex Brooks', 'Andy Denny', 'Lee Denny', 'David Hayes', 'Rich LeGate']

/**
 * The finished 2015 advert, from the festival's own copy, without the 2016 ticket
 * screens we later added at each end. Shown here with Lee Denny's approval. If the
 * makers ask us to take it down, delete it from Mux and remove Film.tsx. The video
 * itself lives on Mux and plays only on leefest.com. Never add it to this repository.
 */
export const film = {
  playbackId: 'wFmeIq7fs9ODNWRrf33PZNYffxCS300i02PVUexKntInU',
  restrictionId: 'bMXcqpoLH1Kyib397iHB1C8X00hDVkws00j6Uu3Z9KXtM',
  poster: '/film/android-leefest-2015.jpg',
  report: 'https://lbbonline.com/news/adameveddb-takes-the-party-outside-for-latest-fun-filled-android-film',
}

export const links = {
  neverworld: 'https://neverworld.co.uk',
  leeDenny: 'https://leedenny.com',
  wildkind: 'https://wildkind.co.uk',
}
