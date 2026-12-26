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
    'LeeFest was an independent, volunteer-run UK music festival. It began in a back garden in Beckenham in August 2006 and ran for eleven festivals, the last on a farm in Kent in August 2017.',
  long: 'LeeFest began in August 2006, when a group of teenage friends were told not to have a house party and put on a festival in the garden instead. About 150 people came. It moved to a school field in 2008, to Highams Hill Farm in Bromley in 2010, and to a wooded farm near Edenbridge in 2016 as LeeFest Presents: The Neverland, with a capacity of 5,000. It won the Grass Roots Festival Award at the 2009 UK Festival Awards and Best Independent Festival at the 2012 AIM Independent Music Awards, and its crew were the National Outdoor Events Association’s Event Team of the Year in 2016. It was founded by Alex Brooks, Andy Denny, Lee Denny, David Hayes and Rich LeGate. In December 2017 it became Neverworld.',
}

export const reviews = [
  { text: 'A gem in the abundance of corporate and plain old boring festivals', by: 'Clash, 2012', href: 'https://www.clashmusic.com/live/leefest-2012/' },
  { text: 'This impromptu shindig has flourished into a two-day extravaganza', by: 'DIY, 2012', href: 'https://diymag.com/review/live/leefest-2012' },
  { text: 'I wish life everywhere would be like this', by: 'Festivals For All, 2017', href: 'https://www.festivalsforall.com/article/leefest-2017-review' },
]

/**
 * Newest first. Without a link, the piece was broadcast, printed or has since
 * gone offline, and is confirmed by a recording, a cutting or the press office’s log.
 */
export const coverage: Coverage[] = [
  { outlet: 'Financial Times', title: 'The launchpad of mum and dad', date: 'October 2026', year: 2026, href: 'https://www.ft.com/content/db2ed7ac-3588-48d9-a3ae-7a64d3b72d14' },
  { outlet: 'IQ Magazine', title: 'Trailblazer: Julia Lowe, Neverworld/Camp Wildfire', date: '25 January 2019', year: 2019, href: 'https://www.iqmagazine.com/2019/01/trailblazer-julia-lowe-neverworld-camp-wildfire/' },
  { outlet: 'NME', title: 'The festival formerly known as LeeFest is becoming something deeply wholesome', date: '2019', year: 2019, href: 'https://www.nme.com/blogs/neverworld-festival-review-2538653' },
  { outlet: 'Access All Areas', title: 'LeeFest rebrands as Neverworld', date: '13 December 2017', year: 2017, href: 'https://accessaa.co.uk/leefest-rebrands-neverworld/' },
  { outlet: 'Music Week', title: 'LeeFest to be reborn as Neverworld for 2018', date: '13 December 2017', year: 2017, href: 'https://www.musicweek.com/live/read/leefest-to-be-reborn-as-neverworld-for-2018/070820' },
  { outlet: 'IQ Magazine', title: 'LeeFest becomes Neverworld from 2018', date: '13 December 2017', year: 2017, href: 'https://www.iqmagazine.com/2017/12/leefest-becomes-neverworld-2018' },
  { outlet: 'KentOnline', title: 'LeeFest to become Neverworld in the summer of 2018', date: '13 December 2017', year: 2017, href: 'https://www.kentonline.co.uk/whats-on/news/leefest-music-festival-relaunches-as-neverworld-for-2018-in-kent-156877/' },
  { outlet: 'Ticketmaster Discover', title: 'LeeFest organisers reveal new Neverworld festival', date: 'December 2017', year: 2017, href: 'https://discover.ticketmaster.co.uk/music/leefest-organisers-reveal-new-neverworld-festival-36520/' },
  { outlet: 'Evening Standard', title: 'LeeFest announces huge new 2018 festival Neverworld', date: 'December 2017', year: 2017, href: 'https://www.standard.co.uk/go/london/music/leefest-announces-huge-new-2018-festival-neverworld-a3718726.html' },
  { outlet: 'Kent Live', title: 'LeeFest organisers return to Kent with new festival', date: 'December 2017', year: 2017, href: 'https://www.kentlive.news/whats-on/music-nightlife/leefest-organisers-return-kent-new-919760' },
  { outlet: 'Supajam', title: 'LeeFest: The Neverland', date: '15 August 2017', year: 2017, href: 'https://supajam.com/live-reviews/leefest-the-neverland/' },
  { outlet: 'KentOnline', title: 'Slaves, Radio 1’s Annie Mac, Jake Bugg and Kate Tempest play LeeFest Presents The Neverland', date: '7 August 2017', year: 2017, href: 'https://www.kentonline.co.uk/whats-on/news/tunbridge-wells-leefest-presents-neverland-with-annie-mac-and-jake-bugg-129948/' },
  { outlet: 'Festivals For All', title: 'LeeFest 2017 Review', date: 'August 2017', year: 2017, href: 'https://www.festivalsforall.com/article/leefest-2017-review' },
  { outlet: 'Pollstar', title: 'Revamped LeeFest celebrates successful premiere', date: '11 August 2016', year: 2016, href: 'https://news.pollstar.com/2016/08/11/revamped-leefest-celebrates-successful-premiere-2/' },
  { outlet: 'Bespoke Magazine', title: 'We caught up with the founder of LeeFest, Lee Denny', date: '5 August 2016', year: 2016 },
  { outlet: 'Popped Music', title: 'Festival Review: LeeFest 2016', date: '5 August 2016', year: 2016, href: 'https://poppedmusic.co.uk/2016/08/05/festival-review-leefest-2016/' },
  { outlet: '100 Days and Nights', title: 'The Scene @ LeeFest Presents Neverland 2016', date: '4 August 2016', year: 2016, href: 'https://100daysandnights.com/the-scene-leefest-presents-neverland/' },
  { outlet: 'RockShot Magazine', title: 'Live: LeeFest Presents: The Neverland @ John Darlings Farm', date: '4 August 2016', year: 2016, href: 'https://rockshotmagazine.com/live-leefest-presents-neverland-2016/' },
  { outlet: 'BBC Introducing in Kent', title: 'Lee’s audio tour of The Neverland', date: '2 August 2016', year: 2016, href: 'http://www.bbc.co.uk/programmes/p0437x74' },
  { outlet: 'Summer Festival Guide', title: 'Leefest Presented The Neverland, and it was awesome. Review 2016', date: '1 August 2016', year: 2016, href: 'https://www.summerfestivalguide.co.uk/reviews/2016/08/01/leefest-presented-the-neverland-and-it-was-awesome-review-2016/' },
  { outlet: 'The Mix Up', title: 'LeeFest presents Neverland, Review', date: 'August 2016', year: 2016, href: 'https://themixup.co.uk/leefest-presents-neverland-review/' },
  { outlet: 'There Goes The Fear', title: 'LeeFest Presents: The Neverland 2016 Roundup', date: 'August 2016', year: 2016, href: 'https://theregoesthefear.com/2016/08/leefest-presents-the-neverland-2016-roundup.php' },
  { outlet: 'BBC Introducing in Kent', title: 'Live from LeeFest: The Neverland', date: '30 July 2016', year: 2016, href: 'http://www.bbc.co.uk/programmes/p0417s80' },
  { outlet: 'BBC Radio 1, Newsbeat', title: 'How LeeFest went from a back garden to a 5,000-person capacity festival', date: '29 July 2016', year: 2016, href: 'https://www.bbc.com/news/newsbeat-36922048' },
  { outlet: 'Kent on Sunday', title: 'Festival grew out of ban on house parties', date: '24 July 2016', year: 2016 },
  { outlet: 'Music Week', title: 'Leefest: From the back garden to the big time', date: '19 July 2016', year: 2016, href: 'http://www.musicweek.com/interviews/read/leefest-from-the-back-garden-to-the-big-time/' },
  { outlet: 'KentOnline', title: 'LeeFest 2016 with Lianne La Havas, Everything Everything and VANT', date: '19 July 2016', year: 2016, href: 'https://www.kentonline.co.uk/whats-on/news/lianne-la-havas-headlines-the-99233/' },
  { outlet: 'Virtual Festivals', title: 'LeeFest: Lee explains Neverland', date: '15 July 2016', year: 2016 },
  { outlet: 'Q Magazine', title: 'Festival playlist: LeeFest 2016 by Lee himself', date: '14 July 2016', year: 2016 },
  { outlet: 'Festival For You', title: 'When an act of teenage rebellion turns into Neverland', date: '10 July 2016', year: 2016, href: 'http://www.festivalforyou.com/news/when-an-act-of-teenage-rebellion-turns-into-neverland' },
  { outlet: 'eFestivals', title: 'eFestivals speaks to LeeFest Presents: The Neverland founder Lee Denny', date: '4 July 2016', year: 2016, href: 'https://efestivals.co.uk/festivals/leefest/2016/interview-leedenny.shtml' },
  { outlet: 'The Telegraph', title: 'Plan a garden festival', date: '17 June 2016', year: 2016, href: 'http://www.telegraph.co.uk/food-and-drink/beer-and-food-pairing/plan-a-garden-festival/' },
  { outlet: 'BBC Radio 6 Music', title: 'Feature on LeeFest: The Neverland', date: '9 June 2016', year: 2016, href: 'http://www.bbc.co.uk/programmes/b07dxtrr' },
  { outlet: 'FUBAR Radio, Harriet Rose’s show', title: 'Interview with Lee Denny', date: '22 March 2016', year: 2016 },
  { outlet: 'BBC Introducing in Kent', title: 'Interview with Abbie McCarthy', date: '19 March 2016', year: 2016 },
  { outlet: 'KentOnline', title: 'LeeFest to mark its tenth year with The Neverland at secret location near Tunbridge Wells', date: '3 February 2016', year: 2016, href: 'https://www.kentonline.co.uk/whats-on/news/leefest-announces-kent-location-70308/' },
  { outlet: 'KentOnline', title: 'The Neverland location revealed in Edenbridge', date: '2016', year: 2016, href: 'https://www.kentonline.co.uk/whats-on/news/leefest-the-neverland-location-revealed-in-edenbridge-96068/' },
  { outlet: 'LBB Online', title: 'adam&eveDDB takes the party outside for Android', date: '16 November 2015', year: 2015, href: 'https://lbbonline.com/news/adameveddb-takes-the-party-outside-for-latest-fun-filled-android-film' },
  { outlet: 'Just Croydon', title: 'Review of LeeFest 2014: the little music festival that could', date: '24 July 2014', year: 2014, href: 'http://www.justcroydon.com/posts/20/culture/review-of-leefest-2014-the-little-music-festival-that-could' },
  { outlet: 'Festivals For All', title: 'LeeFest 2014 Review', date: 'July 2014', year: 2014, href: 'http://www.festivalsforall.com/article/leefest-2014-review' },
  { outlet: 'The Listening Sessions, podcast', title: 'Episode 4, Leefest', date: '13 May 2014', year: 2014, href: 'https://podcasts.apple.com/gb/podcast/episode-4-leefest/id852482547?i=1000312690291' },
  { outlet: 'Access All Areas', title: 'LeeFest’s Lee Denny goes his own way', date: '6 May 2014', year: 2014, href: 'https://accessaa.co.uk/leefests-lee-denny-goes-his-own-way/' },
  { outlet: 'Access All Areas', title: 'LeeFest announces 2014 line-up', date: '18 March 2014', year: 2014, href: 'https://accessaa.co.uk/leefest-announces-2014-line-up/' },
  { outlet: 'Time Out', title: 'LeeFest 2014 listing', date: '24 February 2014', year: 2014, href: 'https://www.timeout.com/london/music-festivals/leefest' },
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
  { outlet: 'Festivals For All', title: 'Interview with Lee Denny, organiser of LeeFest', date: 'June 2012', year: 2012, href: 'https://www.festivalsforall.com/article/idandc-wristbands-interview-with-lee-denny-organiser-of-leefest' },
  { outlet: 'Festivals For All', title: 'LeeFest luxury festival loo up for grabs', date: 'June 2012', year: 2012, href: 'https://www.festivalsforall.com/article/leefest-luxury-festival-loo-up-for-grabs' },
  { outlet: 'Louder Than War', title: 'Leefest 2011, Reviewed', date: '17 August 2011', year: 2011, href: 'https://louderthanwar.com/leefest-2011-reviewed/' },
  { outlet: 'DIY', title: 'Live review: LeeFest 2010', date: '17 August 2010', year: 2010, href: 'https://diymag.com/review/live/leefest-2010' },
  { outlet: 'Summer Festival Guide', title: 'Interview with Lee Denny from LeeFest', date: '8 July 2010', year: 2010, href: 'https://www.summerfestivalguide.co.uk/festival-news/2010/07/08/interview-with-lee-denny-from-leefest/' },
  { outlet: 'BBC News', title: 'From garden party to the new Glastonbury', date: '9 June 2010', year: 2010, href: 'https://www.bbc.co.uk/news/10204572' },
  { outlet: 'The Guardian', title: 'Far from the mainstream festival crowd', date: '20 May 2010', year: 2010, href: 'https://www.theguardian.com/culture/2010/may/20/small-music-festivals-top-10' },
  { outlet: 'StandOut', title: 'Lee… ding the way', date: '1 March 2010', year: 2010, href: 'https://www.standoutmagazine.co.uk/lee-ding-the-way/' },
  { outlet: 'London Tonight, ITV', title: 'LeeFest news feature', date: '14 August 2009', year: 2009, href: 'https://www.youtube.com/watch?v=ZQi5_QB4Z6s' },
]
