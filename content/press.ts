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
  long: 'LeeFest began in August 2006, when a group of teenage friends were told not to have a house party and put on a festival in the garden instead. About 150 people came. It moved to a school field in 2008, to Highams Hill Farm in Bromley in 2010, and to a wooded farm near Edenbridge in 2016 as LeeFest Presents: The Neverland, with a capacity of 5,000. It won Best Grassroots Festival at the 2009 UK Festival Awards and Best Independent Festival at the 2012 AIM Independent Music Awards. It was founded by Alex Brooks, Andy Denny, Lee Denny, David Hayes and Rich LeGate. In December 2017 it became Neverworld.',
}

export const coverage: Coverage[] = [
  { outlet: 'Summer Festival Guide', title: 'Interview with Lee Denny from LeeFest', date: '8 July 2010', year: 2010, href: 'https://www.summerfestivalguide.co.uk/festival-news/2010/07/08/interview-with-lee-denny-from-leefest/' },
  { outlet: 'StandOut', title: 'Lee… ding the way', date: '2010', year: 2010, href: 'https://www.standoutmagazine.co.uk/lee-ding-the-way/' },
  { outlet: 'DIY', title: 'LeeFest 2010, live review', date: 'August 2010', year: 2010, href: 'https://diymag.com/review/live/leefest-2010' },
  { outlet: 'urban75', title: 'LeeFest 2013 in photographs', date: 'July 2013', year: 2013, href: 'https://www.urban75.org/blog/photos-of-leefest-2013-a-small-but-perfectly-formed-non-profit-festival-in-the-south-of-england/' },
  { outlet: 'Access All Areas', title: 'LeeFest’s Lee Denny goes his own way', date: '6 May 2014', year: 2014, href: 'https://accessaa.co.uk/leefests-lee-denny-goes-his-own-way/' },
  { outlet: 'KentOnline', title: 'The Neverland location revealed', date: '2016', year: 2016, href: 'https://www.kentonline.co.uk/whats-on/news/leefest-the-neverland-location-revealed-in-edenbridge-96068/' },
  { outlet: 'eFestivals', title: 'Interview with Lee Denny', date: '4 July 2016', year: 2016, href: 'https://efestivals.co.uk/festivals/leefest/2016/interview-leedenny.shtml' },
  { outlet: 'Pollstar', title: 'Revamped LeeFest celebrates successful premiere', date: '11 August 2016', year: 2016, href: 'https://news.pollstar.com/2016/08/11/revamped-leefest-celebrates-successful-premiere-2/' },
  { outlet: 'KentOnline', title: 'The Neverland with Annie Mac and Jake Bugg', date: '2017', year: 2017, href: 'https://www.kentonline.co.uk/whats-on/news/tunbridge-wells-leefest-presents-neverland-with-annie-mac-and-jake-bugg-129948/' },
]
