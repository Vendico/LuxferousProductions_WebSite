import anathema from './posters/anathema.jpg';
import barbarians from './posters/barbarians.jpg';
import burythehatchet from './posters/burythehatchet.jpg';
import cobaltblue from './posters/cobaltblue.jpg';
import creeps from './posters/creeps.jpg';
import devilscircus from './posters/devilscircus.jpg';
import grandemal from './posters/grandemal.jpg';
import kingtoad from './posters/kingtoad.jpg';
import panacea from './posters/panacea.jpg';
import pennyman from './posters/pennyman.jpg';
import stranger from './posters/stranger.jpg';
import topsecretcrush from './posters/topsecretcrush.jpg';

export interface PageLink {
  label: string;
  url: string;
}

interface Award {
  /** Goes before each honor. Leave out for an Official Selection. */
  result?: 'Won' | 'Nominated for';
  honors: string[];
  /** Year and festival. */
  festival: string;
  /** Pages that confirm it, shown only on the Awards page. */
  proof?: PageLink[];
}

export interface Title {
  name: string;
  /** Genre and length, or the kind of title. */
  details: string;
  rating?: string;
  /** The big line under the name: a poster tagline or a line from the description. */
  line?: string;
  description?: string;
  /** Also puts the title on the Awards page. */
  award?: Award;
  /** The title's own pages elsewhere. */
  links?: PageLink[];
  /** The trailer's YouTube id: the part after "v=" in its address. */
  trailer?: string;
  poster: string;
  /** The poster's width divided by its height. */
  shape: number;
  /** Page background while this title is showing. Must be dark enough for white text. */
  color: string;
  series?: boolean;
  /** What Brent Jones and Joel Rook did on it. Nobody else is credited on the site. */
  credits?: { 'Brent Jones': string; 'Joel Rook': string };
}

/** The end of a title's address: "Devil’s Circus" is devils-circus. */
export const slugOf = ({ name }: Title) =>
  name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-');

/** In filmstrip order. */
export const titles: Title[] = [
  {
    name: 'King Toad',
    details: 'Drama, action. Feature length',
    rating: 'R',
    line: '“If I wasn’t so amused, I’d be deeply disturbed by your stupidity.”',
    description:
      'Inhabitants of a small town learn redemption comes at a price.',
    trailer: 'Xt9hNDcLugg',
    poster: kingtoad,
    shape: 511 / 758,
    color: '#33291f',
  },
  {
    name: 'Penny Man',
    details: 'Science fiction, drama. Feature length',
    rating: 'R',
    line: 'Time to save the world.',
    description: 'Only an insane young man can handle saving the world.',
    poster: pennyman,
    shape: 480 / 736,
    color: '#262a63',
    credits: {
      'Brent Jones': 'Director',
      'Joel Rook': 'Writer',
    },
  },
  {
    name: 'Creeps',
    details: 'Horror, comedy. Feature length',
    rating: 'PG-13',
    line: 'Scream all you like. It won’t save you.',
    description:
      'A trio of teenagers decide to fight when monsters move into their town.',
    trailer: 'vuWxpoIbSFU',
    poster: creeps,
    shape: 720 / 1213,
    color: '#343437',
    credits: {
      'Brent Jones': 'Director',
      'Joel Rook': 'Writer',
    },
  },
  {
    name: 'Top Secret Crush',
    details: 'Action, comedy. Feature length',
    rating: 'PG-13',
    line: 'High stakes espionage collides with ordinary people.',
    trailer: 'pBkiQ-Ar0LY',
    poster: topsecretcrush,
    shape: 677 / 600,
    color: '#6b1210',
  },
  {
    name: 'Bury the Hatchet',
    details: 'Mystery, comedy. Feature length',
    rating: 'PG-13',
    line: 'This family is murder.',
    description:
      'A wealthy family exposes their true selves to get their hands on a massive inheritance.',
    poster: burythehatchet,
    shape: 720 / 1067,
    color: '#8a1111',
    credits: {
      'Brent Jones': 'Director, executive producer, cinematographer, editor',
      'Joel Rook': 'Writer',
    },
  },
  {
    name: 'Anathema',
    details: 'Short film collection',
    line: 'Are humans a curse?',
    description:
      'This short film collection portrays themes ranging from evil criminals to deadly diseases and revenge. Open your eyes and discover fear.',
    poster: anathema,
    shape: 720 / 1048,
    color: '#4a2a0b',
  },
  {
    name: 'Panacea',
    details: 'Short film collection',
    line: 'From the macabre to the bizarre; the humorous to dramatic.',
    description:
      'This huge compilation of stories has something for everyone. Find it all here on Panacea.',
    poster: panacea,
    shape: 457 / 640,
    color: '#6a3f14',
  },
  {
    name: 'Devil’s Circus',
    details: 'Web series',
    line: 'A life of death forges them into cold hearted killers.',
    description:
      'Devil’s Circus follows three murderers from childhood trauma to adulthood, on a rampage of home invasions, robbery, and brutality. Local law enforcement and the FBI always seem to be one step behind.',
    award: {
      result: 'Won',
      honors: [
        'Outstanding Drama Series',
        'Outstanding Director in a Drama Series',
      ],
      festival: '2014 LA Webfest',
    },
    links: [
      {
        label: 'Moxie Cinema',
        url: 'https://www.moxiecinema.com/films/devils-circus',
      },
    ],
    poster: devilscircus,
    shape: 373 / 523,
    color: '#6b3705',
    series: true,
  },
  {
    name: 'Stranger',
    details: 'Web series',
    line: 'This will probably include breaking the law.',
    description:
      'When an introverted slave to routine meets Charlie Boone, his life is turned upside down. Charlie uses insane methods to pull this introvert out of his shell and live life to its fullest.',
    award: {
      honors: ['Official Selection'],
      festival: '2015 LA Webfest',
    },
    links: [
      {
        label: 'IMDb',
        url: 'https://www.imdb.com/title/tt3564022/',
      },
      {
        label: 'Facebook',
        url: 'https://www.facebook.com/profile.php?id=100066534623396',
      },
    ],
    poster: stranger,
    shape: 720 / 917,
    color: '#1f2d78',
    series: true,
  },
  {
    name: 'Cobalt Blue',
    details: 'Web series',
    line: '“All my life I wanted to be a private investigator.”',
    description:
      'Jackson Hobbs is a private investigator who works by the codes set forth by characters such as Magnum P.I. and Simon & Simon. Join him and his unhinged partner as they take on whatever mysterious case they can get their hands on.',
    poster: cobaltblue,
    shape: 457 / 640,
    color: '#0b4c74',
    series: true,
  },
  {
    name: 'Grande Mal',
    details: 'Web series',
    line: 'Everything is a clue. Pay attention.',
    description:
      'Who am I? An amnesiac tries to discover his true identity and the odd cast of characters he meets along the way.',
    award: {
      result: 'Nominated for',
      honors: ['Outstanding Special/Visual Effects in a Drama'],
      festival: '2016 LA Webfest',
      proof: [
        {
          label: 'See the laurel on Facebook',
          url: 'https://www.facebook.com/photo/?fbid=759530187515295&set=a.381824000777575',
        },
      ],
    },
    links: [
      {
        label: 'IMDb',
        url: 'https://www.imdb.com/title/tt4425140/',
      },
      {
        label: 'Facebook',
        url: 'https://www.facebook.com/profile.php?id=100068499336997',
      },
    ],
    poster: grandemal,
    shape: 362 / 523,
    color: '#36494c',
    series: true,
    credits: {
      'Brent Jones': 'Director, executive producer, cinematographer, editor',
      'Joel Rook': 'Writer, plays John Doe',
    },
  },
  {
    name: 'Barbarians',
    details: 'Web series',
    description: 'Description to come.',
    poster: barbarians,
    shape: 720 / 1048,
    color: '#532410',
    series: true,
    credits: {
      'Brent Jones': 'Director, writer, producer, cinematographer, editor',
      'Joel Rook': 'Writer, author of the novel',
    },
  },
];
