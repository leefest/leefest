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
  map2016: photo('2016-map', 960, 679, 'Illustrated map of The Neverland showing its woods, lagoon and pirate town', 'The map of The Neverland, 2016'),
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
    text: 'The line-up was booked within hours of the car leaving the drive. The stage came from school, in exchange for a crate of ale for the caretaker. None of us could drive, so we wheeled it a mile home in shopping trolleys. Steve ran the door and charged the council £3 each to come in. We raised £250 for Teenage Cancer Trust.',
    acts: ['Isobel', 'Jamo! at the Disco', 'Kyrill', 'Femme Fatale', 'James Bran', 'B>L<T', 'Grandpa Snail'],
    poster: poster(2006, 600, 410),
    photos: [photos.gardenNight],
    source: 'Date and acts: original poster (3 August 2006 was a Thursday). Wikipedia gives 31 August, which is the 2007 date. £250: 2008 poster. Stage, trolleys and Steve: the festival’s own history, 2012. No Portaloos: the festival’s own history, 2009.',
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
    source: 'Original poster. Crowd: festival records range from 1,000 to 1,200; Wikipedia says 1,500, which was the capacity. Savings and awards night: the festival’s own history, 2012. Portaloos: its 2009 history.',
  },
  {
    year: 2010,
    date: 'Saturday 14 August',
    place: 'Highams Hill Farm, Bromley',
    size: 'About 2,000 people.',
    text: 'Too loud for Beckenham, we went looking for a farmer who would have us. The council took some persuading, so we read up on licensing law and the physics of noise, and got our licence. There was room for camping at last.',
    acts: ['The Futureheads', 'Does It Offend You, Yeah?', 'The King Blues', 'Fenech-Soler', 'Hot Club de Paris', 'Johnny Foreigner', 'King Charles', 'Keston Cobblers Club', 'Starsmith', 'Jakwob'],
    poster: poster(2010, 1024, 1536),
    photos: [photos.friends2010],
    source: 'Original poster; DIY review. Wikipedia lists Bastille for 2010, but they are not on the poster, so they are left out here. Noise, farm and licence: the festival’s own history, 2012.',
  },
  {
    year: 2011,
    date: '12 and 13 August',
    place: 'Highams Hill Farm',
    text: 'Two days before we opened, London was rioting and we could see the smoke from the site. The police and the council let us go ahead. The people who came, and the way they were with each other, restored our faith. Louder Than War thought it felt “rather more like a village fete than a music festival, although in a good way”.',
    acts: ['British Sea Power', 'Young Knives', 'Get Cape. Wear Cape. Fly', 'Fenech-Soler', 'DJ Fresh', 'The Whip', 'Little Comets', 'Dutch Uncles', 'To Kill a King'],
    poster: poster(2011, 1400, 1972),
    photos: [photos.build2011],
    source: 'Original poster; Louder Than War review, 17 August 2011; Wikipedia. The riots: the festival’s own history, 2012.',
  },
  {
    year: 2012,
    date: '29 and 30 June',
    place: 'Highams Hill Farm',
    size: 'Capacity 2,500.',
    text: 'We decided to stop growing for a while and make it better instead. It won Best Independent Festival at the AIM Independent Music Awards.',
    acts: ['Mystery Jets', 'Ghostpoet', 'Bastille', 'Slow Club', 'Summer Camp', 'Casiokids', 'Jakwob', 'Public Service Broadcasting', 'The Skints'],
    poster: poster(2012, 1400, 1977),
    photos: [photos.main2012, photos.koala2012],
    source: 'Original poster; eFestivals, DIY and Clash. Wikipedia gives July, which is wrong. The decision not to grow: the festival’s own history, January 2012.',
  },
  {
    year: 2013,
    date: '12 to 14 July',
    place: 'Highams Hill Farm',
    text: 'We wanted to stay independent, so we asked the people who came. On Kickstarter, 680 of them put in more than £50,000, and 160 joined the Campfire Cabinet to help decide what we did next. The Skints, who had been on the bill in our first field, were top of the bill on the Sunday.',
    acts: ['Noisettes', 'Delphic', 'London Grammar', 'Clean Bandit', 'Public Service Broadcasting', 'King Charles', 'Stanton Warriors', 'The Skints'],
    poster: poster(2013, 1400, 1807),
    photos: [photos.main2013, photos.bubbles2013, photos.guitars2013],
    source: 'Original posters, 2008 and 2013; eFestivals 2013 (Sunday headliner); urban75; Access All Areas, 6 May 2014 (Kickstarter).',
  },
  {
    year: 2014,
    date: '11 to 13 July',
    place: 'Highams Hill Farm',
    text: 'Our fifth year at Highams Hill, and the last. Several of the names lower down the poster did not stay there long.',
    acts: ['The Cribs', 'Frightened Rabbit', 'Dan le Sac vs Scroobius Pip', 'MØ', 'Years & Years', 'Young Fathers', 'Jack Garratt', 'Maribou State', 'Rae Morris', 'Krafty Kuts', 'Palace', 'The Magic Gang', 'Fickle Friends'],
    poster: poster(2014, 1400, 1980),
    photos: [photos.goldenStage, photos.hands2014, photos.shoulders2014, photos.sunset2014],
    source: 'Original poster; eFestivals 2014.',
  },
  {
    year: 2015,
    date: 'A year off',
    place: 'No festival',
    text: 'A fallow year. We were all volunteers, most of us with full-time jobs, and the festival had grown faster than any of us expected. Lee started Camp Wildfire. In November, Android told the story of the garden in a television advert.',
    source: 'eFestivals interview, 4 July 2016; The Drum, 13 November 2015; the festival’s own announcement plan, January 2015.',
  },
  {
    year: 2016,
    name: 'LeeFest Presents: The Neverland',
    date: '28 to 30 July',
    place: 'Near Edenbridge, Kent',
    size: 'Capacity 5,000.',
    text: 'Ten years on, we came back with somewhere you never had to grow up: a wooded farm in Kent, rebuilt as Skull Ridge, The Neverwoods and Mermaids Lagoon.',
    acts: ['Lianne La Havas', 'Circa Waves', 'Everything Everything', 'Ghostpoet', 'Roots Manuva', 'Shura', 'Little Simz', 'Loyle Carner', 'The 2 Bears', 'Submotion Orchestra'],
    poster: poster(2016, 1384, 2100, 'The Neverland, first line-up poster, 2016'),
    photos: [photos.lianne2016, photos.fire2016, photos.map2016],
    source: 'Original poster; KentOnline; eFestivals.',
  },
  {
    year: 2017,
    name: 'LeeFest Presents: The Neverland',
    date: '10 to 12 August',
    place: 'Near Edenbridge, Kent',
    size: 'Capacity 5,000.',
    text: 'The last one with Lee’s name on it. It had long since stopped being about one person’s garden, and that December it became Neverworld.',
    acts: ['Jake Bugg', 'Annie Mac', 'Slaves', 'Kae Tempest', 'Jungle (DJ set)', 'Wild Beasts', 'Tom Grennan', 'Parcels', 'Georgia', 'Shame', 'Maribou State'],
    poster: poster(2017, 1288, 1796, 'The Neverland line-up poster, 2017'),
    photos: [photos.flamingos2017],
    source: 'Original poster; eFestivals 2017; KentOnline; Access All Areas, 13 December 2017 (rename). Reason for the name: the festival’s own notes, November 2015.',
  },
]

/** The page gets wider with each of these, as the festival did. */
export const eras = [
  { name: 'The garden', scale: 'garden', from: 2006, to: 2007 },
  { name: 'The field', scale: 'field', from: 2008, to: 2009 },
  { name: 'The farm', scale: 'farm', from: 2010, to: 2015 },
  { name: 'The Neverland', scale: 'neverland', from: 2016, to: 2017 },
].map((era) => ({ ...era, years: years.filter(({ year }) => year >= era.from && year <= era.to) }))

/**
 * Chosen by how well known they are now, not by where they were on the poster.
 * `played` says "On the bill" where the running order or poster lists them but we
 * have not found a review of the set. Sources: eFestivals line-ups, published
 * reviews and the festival's own stage times; later facts from the Official
 * Charts, the Mercury Prize, the BRITs and Wikipedia, checked December 2026.
 */
export const earlyActs = [
  { name: 'Little Simz', year: 2016, played: 'Friday, main stage', since: 'Won the Mercury Prize in 2022 and headlined The O2 in 2025.' },
  { name: 'Bastille', year: 2012, played: 'Saturday afternoon, main stage', since: 'Three number one albums and a BRIT Award. Pompeii came out eight months later.' },
  { name: 'London Grammar', year: 2013, played: 'Saturday, around dusk', since: 'First album out that September. Two number ones since.' },
  { name: 'Clean Bandit', year: 2013, played: 'Sunday', since: 'Rather Be was a number one six months later, and won a Grammy. Three more number ones followed.' },
  { name: 'Years & Years', year: 2014, played: 'Saturday, third from the top', since: 'BBC Sound of 2015 the next January, then a number one single and album.' },
  { name: 'MØ', year: 2014, played: 'Saturday, second from the top', since: 'Lean On, a year later, was one of the best-selling songs in the world.' },
  { name: 'Loyle Carner', year: 2016, played: 'On the bill, Thursday, Tootles Circus', since: 'First album six months later. Two Mercury nominations since.' },
  { name: 'Young Fathers', year: 2014, played: 'On the bill, Friday, Lava Lounge', since: 'Won the Mercury Prize that October. Scored 28 Years Later.' },
  { name: 'Tom Grennan', year: 2017, played: 'On the bill, Friday afternoon, main stage', since: 'Three number one albums in a row.' },
  { name: 'Parcels', year: 2017, played: 'Friday, half an hour, main stage', since: 'Coachella and Glastonbury in 2025.' },
]

/** On the bill early, in the order they appeared. Same sources as above. */
export const moreActs = [
  'Starsmith (2009)',
  'Public Service Broadcasting (2011, 2012 and 2013)',
  'Jack Garratt (2014)',
  'Maribou State (2014 and 2017)',
  'Palace (2014)',
  'The Big Moon (2016)',
  'Georgia (2017)',
  'Hak Baker (2017)',
  'Hannah Peel (2017)',
  'Shame (2017)',
  'Sorry (2017)',
]

export type Award = { title: string; by: string; year: number }

/**
 * 2009: NME, November 2009. 2012: The Line of Best Fit, 29 October 2012.
 * 2016: National Outdoor Events Association winners announcement.
 */
export const awards: Award[] = [
  { title: 'Grass Roots Festival Award', by: 'UK Festival Awards', year: 2009 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2012 },
  { title: 'Event Team of the Year', by: 'National Outdoor Events Association', year: 2016 },
]

/**
 * 2009: the festival's press release. 2012: Festival Kidz. 2013: The Quietus
 * (AIM) and Access All Areas (line-up). 2014: DIY. 2016: UK Festival Awards
 * shortlist, 31 October 2016, and the NOEA announcement.
 */
export const nominations: Award[] = [
  { title: 'Runner-up, Event of the Year', by: 'National Outdoor Events Association', year: 2016 },
  { title: 'Grass Roots Festival Award', by: 'UK Festival Awards', year: 2016 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2014 },
  { title: 'Best Independent Festival', by: 'AIM Independent Music Awards', year: 2013 },
  { title: 'Best Line-Up', by: 'UK Festival Awards', year: 2013 },
  { title: 'Best Line-Up', by: 'UK Festival Awards', year: 2012 },
  { title: 'Best Small Festival', by: 'UK Festival Awards', year: 2009 },
  { title: 'Best Toilets', by: 'UK Festival Awards', year: 2009 },
]

/** Given to one of us rather than all of us. Flavour, December 2012; NOEA, November 2016. */
export const personalAwards: (Award & { to: string })[] = [
  { title: 'Judges’ Award', by: 'National Outdoor Events Association', year: 2016, to: 'Lee Denny' },
  { title: 'Achievement Through the Arts', by: 'Spirit of London Awards', year: 2012, to: 'Lee Denny' },
]

export const quotes = [
  {
    text: 'LeeFest has a talent for picking tomorrow’s next big British acts.',
    by: '100 Days and Nights, 2016',
    href: 'https://100daysandnights.com/the-scene-leefest-presents-neverland/',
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
export const coverage = ['BBC Radio 1', 'BBC Radio 6 Music', 'The Guardian', 'ITV News', 'The Telegraph', 'Music Week', 'Time Out', 'Clash', 'DIY']

/** Alphabetical by surname, always together and always the same size. */
export const founders = ['Alex Brooks', 'Andy Denny', 'Lee Denny', 'David Hayes', 'Rich LeGate']

export const alsoCredited = [
  { name: 'Luke Jackson', note: 'Won the My Generation Award at the Total Production International Awards for LeeFest, aged 19.' },
  { name: 'Julia “Jules” Lowe', note: 'First played LeeFest with Keston Cobblers Club, then became its creative director.' },
  { name: 'Chris Meredith', note: 'Booked the line-ups and became a director of the festival. Chris died in September 2019.' },
  { name: 'Finlay Dow-Smith', note: 'Played the very first LeeFest, and came back as Starsmith.' },
  { name: 'Squib Swain', note: 'Artist liaison in the early field years, and visuals in the garden in 2007.' },
  { name: 'Steph Denny, Phil Grice and Liam Hall', note: 'Led the bars, the power and the site in 2016.' },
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
