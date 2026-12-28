/** Facts about the church and the site that do not depend on the language. */

/** While true, every page shows the draft banner and asks search engines to stay away. Set to false at launch. */
export const DRAFT = true;

export const TIME_ZONE = 'America/New_York';

export const CHURCH = {
  nameEn: 'New Life Church',
  nameRu: 'Церковь «Новая жизнь»',
  address: '46611 Jefferson Drive, Sterling, VA 20165',
  phoneLabel: '(571) 594-4658',
  phoneHref: 'tel:+15715944658',
  email: 'NewLifeDC@gmail.com',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=46611+Jefferson+Drive+Sterling+VA+20165',
  giveUrl: 'https://www.paypal.com/fundraiser/charity/2238874',
} as const;

export const SOCIAL = {
  youtube: 'https://www.youtube.com/channel/UCav9-NDWnoKII_I9-njd7HQ',
  facebook: 'https://www.facebook.com/newlifedc/',
  instagram: 'https://www.instagram.com/newlifedc/',
  telegram: 'https://t.me/+YRwPfUfN6uI3OWQx',
} as const;

export const YOUTUBE = {
  channel: SOCIAL.youtube,
  streams: `${SOCIAL.youtube}/streams`,
  /** The channel's uploads as a playlist: always starts with the newest video, no API key needed */
  latest: 'https://www.youtube-nocookie.com/embed/videoseries?list=UUav9-NDWnoKII_I9-njd7HQ',
  video: (id: string) => `https://www.youtube-nocookie.com/embed/${id}`,
} as const;
