/**
 * Everything on the press page. Only list coverage that can be opened or that
 * we hold a copy of, and link to the original wherever it is still online.
 */

export type Coverage = {
  outlet: string
  title: string
  /** As precise as the source allows, for example "17 August 2011" or "2013". */
  date: string
  year: number
  href?: string
}

export const boilerplate = {
  short:
    'LeeFest was an independent, volunteer-run UK music festival. It began in a back garden in Beckenham in August 2006 and ran for nine summers, growing into an award-winning weekend on a farm in Bromley. In 2016 its story carried on as Neverworld.',
  long: 'LeeFest began in August 2006, when a group of teenage friends were told not to have a house party and put on a festival in the garden instead. About 150 people came. It moved to a school field in 2008 and to Highams Hill Farm in Bromley in 2010, and stayed non-profit and run by volunteers. It won the Grass Roots Festival Award at the 2009 UK Festival Awards and Best Independent Festival at the 2012 AIM Independent Music Awards. In 2015 it took a year off, and Android told its story in a television advert. It was founded by Alex Brooks, Andy Denny, Lee Denny, David Hayes and Rich LeGate. From 2016 the festival became Neverworld, in the Kent countryside, and that story is told at neverworld.co.uk.',
}

export const reviews = [
  { text: 'A gem in the abundance of corporate and plain old boring festivals', by: 'Clash, 2012', href: 'https://www.clashmusic.com/live/leefest-2012/' },
  { text: 'This impromptu shindig has flourished into a two-day extravaganza', by: 'DIY, 2012', href: 'https://diymag.com/review/live/leefest-2012' },
  { text: 'LeeFest has an excellent spirit and ethos', by: 'eFestivals, 2013', href: 'https://www.efestivals.co.uk/festivals/leefest/2013/review-overview.shtml' },
]

/**
 * Newest first. Without a link, the piece was broadcast, printed or has since
 * gone offline, and is confirmed by a recording, a cutting or the press office’s log.
 * Festival coverage from 2016 onwards is on neverworld.co.uk.
 */
export const coverage: Coverage[] = [
  { outlet: 'Financial Times', title: 'The launchpad of mum and dad', date: 'October 2026', year: 2026, href: 'https://www.ft.com/content/db2ed7ac-3588-48d9-a3ae-7a64d3b72d14' },
  { outlet: 'Ad Break Anthems', title: 'Google Android, LeeFest', date: '23 November 2015', year: 2015, href: 'https://adbreakanthems.com/november-23-google-android-leefest/' },
  { outlet: 'LBB Online', title: 'adam&eveDDB Takes the Party Outside for Latest Fun-filled Android Film', date: '16 November 2015', year: 2015, href: 'https://lbbonline.com/news/adameveddb-takes-the-party-outside-for-latest-fun-filled-android-film' },
  { outlet: 'The Drum', title: 'Android continues to celebrate millennials’ achievements in new ad', date: '13 November 2015', year: 2015, href: 'https://www.thedrum.com/news/2015/11/13/android-continues-celebrate-millennials-achievements-new-ad' },
  { outlet: 'Just Croydon', title: 'Review of LeeFest 2014: the little music festival that could', date: '24 July 2014', year: 2014, href: 'http://www.justcroydon.com/posts/20/culture/review-of-leefest-2014-the-little-music-festival-that-could' },
  { outlet: 'Festivals For All', title: 'LeeFest 2014 Review', date: 'July 2014', year: 2014, href: 'http://www.festivalsforall.com/article/leefest-2014-review' },
  { outlet: 'The Listening Sessions, podcast', title: 'Episode 4, Leefest', date: '13 May 2014', year: 2014, href: 'https://podcasts.apple.com/gb/podcast/episode-4-leefest/id852482547?i=1000312690291' },
  { outlet: 'Access All Areas', title: 'LeeFest’s Lee Denny goes his own way', date: '6 May 2014', year: 2014, href: 'https://accessaa.co.uk/leefests-lee-denny-goes-his-own-way/' },
  { outlet: 'Access All Areas', title: 'LeeFest announces 2014 line-up', date: '18 March 2014', year: 2014, href: 'https://accessaa.co.uk/leefest-announces-2014-line-up/' },
  { outlet: 'Time Out', title: 'LeeFest 2014 listing', date: '24 February 2014', year: 2014, href: 'https://www.timeout.com/london/music-festivals/leefest' },
  { outlet: 'Festivals For All', title: 'LeeFest backers debate festival’s future', date: '2014', year: 2014, href: 'https://www.festivalsforall.com/article/leefest-backers-debate-festivals-future' },
  { outlet: 'eFestivals', title: 'LeeFest has an excellent spirit and ethos', date: '24 July 2013', year: 2013, href: 'https://www.efestivals.co.uk/festivals/leefest/2013/review-overview.shtml' },
  { outlet: 'urban75', title: 'Photos of Leefest 2013, a small but perfectly formed non-profit festival', date: '16 July 2013', year: 2013, href: 'https://www.urban75.org/blog/photos-of-leefest-2013-a-small-but-perfectly-formed-non-profit-festival-in-the-south-of-england/' },
  { outlet: 'God Is In The TV', title: 'The Skints & London Grammar join Noisettes, Delphic and Stealing Sheep at LEEFEST', date: '20 June 2013', year: 2013, href: 'https://www.godisinthetvzine.co.uk/2013/06/20/the-skints-london-grammar-join-noisettes-delphic-and-stealing-sheep-at-leefest/' },
  { outlet: 'Xfm, Sunta Templeton’s Sunday show', title: 'LeeFest festival feature', date: 'June 2013', year: 2013 },
  { outlet: 'Music News', title: 'LeeFest makes history', date: '3 May 2013', year: 2013, href: 'https://www.music-news.com/news/UK/65545/LeeFest-makes-history' },
  { outlet: 'eFestivals', title: 'LeeFest secures future through Kickstarter', date: '2 May 2013', year: 2013, href: 'https://www.efestivals.co.uk/news/13/130502e.shtml' },
  { outlet: 'Campaign', title: 'LeeFest reaches £50,000 target on Kickstarter', date: 'May 2013', year: 2013, href: 'https://www.campaignlive.co.uk/article/leefest-reaches-50000-target-kickstarter/1181055' },
  { outlet: 'ITV News London', title: 'Live studio interview on the LeeFest Kickstarter campaign', date: '9 April 2013', year: 2013 },
  { outlet: 'Music Ally', title: 'LeeFest music festival gets crowdfunding on Kickstarter', date: '4 April 2013', year: 2013, href: 'https://musically.com/2013/04/04/leefest-music-festival-gets-crowdfunding-on-kickstarter/' },
  { outlet: 'eFestivals', title: 'LeeFest looks to Kickstarter to grow', date: '3 April 2013', year: 2013, href: 'https://www.efestivals.co.uk/news/13/130403a.shtml' },
  { outlet: 'Access All Areas', title: 'LeeFest Calls For Cash From Kickstarter', date: '3 April 2013', year: 2013, href: 'https://accessaa.co.uk/leefest-calls-for-cash-from-kickstarter/' },
  { outlet: 'Campaign', title: 'LeeFest asks fans to join its board in crowd-funding bid', date: '3 April 2013', year: 2013, href: 'https://www.campaignlive.co.uk/article/leefest-asks-fans-join-its-board-crowd-funding-bid/1176638' },
  { outlet: 'Skiddle', title: 'LeeFest invites fans to invest in the festival’s future', date: '3 April 2013', year: 2013, href: 'https://www.skiddle.com/news/all/LeeFest-invites-fans-to-invest-in-the-festivals-future-/16526/' },
  { outlet: 'DIY', title: 'LeeFest 2012 review', date: '9 July 2012', year: 2012, href: 'https://diymag.com/review/live/leefest-2012' },
  { outlet: 'Clash', title: 'LeeFest 2012', date: '3 July 2012', year: 2012, href: 'https://www.clashmusic.com/live/leefest-2012/' },
  { outlet: 'Festivals For All', title: 'ID&C Wristbands Interview with Lee Denny organiser of LeeFest', date: 'June 2012', year: 2012, href: 'https://www.festivalsforall.com/article/idandc-wristbands-interview-with-lee-denny-organiser-of-leefest' },
  { outlet: 'Festivals For All', title: 'LeeFest luxury festival loo up for grabs', date: 'June 2012', year: 2012, href: 'https://www.festivalsforall.com/article/leefest-luxury-festival-loo-up-for-grabs' },
  { outlet: 'God Is In The TV', title: 'REVIEW: LeeFest 2011', date: '18 August 2011', year: 2011, href: 'https://www.godisinthetvzine.co.uk/2011/08/18/review-leefest-2011/' },
  { outlet: 'Louder Than War', title: 'Leefest 2011, Reviewed', date: '17 August 2011', year: 2011, href: 'https://louderthanwar.com/leefest-2011-reviewed/' },
  { outlet: 'DIY', title: 'Live review: LeeFest 2010', date: '17 August 2010', year: 2010, href: 'https://diymag.com/review/live/leefest-2010' },
  { outlet: 'Summer Festival Guide', title: 'Interview with Lee Denny from LeeFest', date: '8 July 2010', year: 2010, href: 'https://www.summerfestivalguide.co.uk/festival-news/2010/07/08/interview-with-lee-denny-from-leefest/' },
  { outlet: 'BBC News', title: 'From garden party to the new Glastonbury', date: '9 June 2010', year: 2010, href: 'https://www.bbc.co.uk/news/10204572' },
  { outlet: 'The Guardian', title: 'Far from the mainstream festival crowd', date: '20 May 2010', year: 2010, href: 'https://www.theguardian.com/culture/2010/may/20/small-music-festivals-top-10' },
  { outlet: 'StandOut', title: 'Lee… ding the way', date: '1 March 2010', year: 2010, href: 'https://www.standoutmagazine.co.uk/lee-ding-the-way/' },
  { outlet: 'London Tonight, ITV', title: 'LeeFest news feature', date: '14 August 2009', year: 2009, href: 'https://www.youtube.com/watch?v=ZQi5_QB4Z6s' },
]
