/**
 * UI strings (navigation, buttons, labels).
 * Page content (profile, research, publications, team, news, join) is maintained in src/content/.
 */
export const languages = {
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.publications': 'Publications',
    'nav.team': 'Team',
    'nav.news': 'News',
    'nav.join': 'Join Us',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.skip': 'Skip to content',

    'home.joinHeading': 'Join Our Lab',

    'profile.education': 'Education',
    'profile.experience': 'Appointments',
    'profile.honors': 'Honors & Funding',

    'research.keywords': 'Keywords',

    'pub.featured': 'Selected Publications',
    'pub.all': 'All Publications',
    'pub.legend.first': 'First author',
    'pub.legend.cofirst': 'Co-first author',
    'pub.legend.corresponding': 'Corresponding author',
    'pub.legend.cocorresponding': 'Co-corresponding author',
    'pub.pdf': 'PDF',
    'pub.code': 'GitHub',
    'pub.figure': 'Figure',
    'pub.doi': 'DOI',
    'pub.type.chapter': 'Book chapter',
    'pub.type.preprint': 'Preprint',
    'pub.type.patent': 'Patent',

    'team.pi': 'Principal Investigator',
    'team.postdoc': 'Postdoctoral Fellows',
    'team.phd': 'PhD Students',
    'team.master': 'Master’s Students',
    'team.undergrad': 'Undergraduate Students',
    'team.staff': 'Research Staff',
    'team.alumni': 'Alumni',
    'team.since': 'Joined',
    'team.now': 'Now',

    'news.cat.publication': 'Publication',
    'news.cat.research': 'Research',
    'news.cat.exchange': 'Academic Exchange',
    'news.cat.team': 'Lab News',
    'news.back': 'Back to news',
    'news.empty': 'No news yet.',
    'news.external': 'External link',

    'contact.affiliation': 'Affiliation',
    'contact.address': 'Mailing address',
    'contact.email': 'Email',
    'contact.academic': 'Academic profiles',

    'common.placeholder': 'To be added',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];
