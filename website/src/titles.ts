import alienhand from './posters/alienhand.jpg';
import anathema from './posters/anathema.jpg';
import barbarians from './posters/barbarians.jpg';
import blackrabbit from './posters/blackrabbit.jpg';
import burythehatchet from './posters/burythehatchet.jpg';
import cobaltblue from './posters/cobaltblue.jpg';
import creeps from './posters/creeps.jpg';
import devilscircus from './posters/devilscircus.jpg';
import gapewideopen from './posters/gapewideopen.jpg';
import grandemal from './posters/grandemal.jpg';
import hunterofthesun from './posters/hunterofthesun.jpg';
import immortal from './posters/immortal.jpg';
import kingtoad from './posters/kingtoad.jpg';
import panacea from './posters/panacea.jpg';
import pennyman from './posters/pennyman.jpg';
import stranger from './posters/stranger.jpg';
import topsecretcrush from './posters/topsecretcrush.jpg';
import waiting from './posters/waiting.jpg';
import alienhandScene from './scenes/alienhand.jpg';
import anathemaScene from './scenes/anathema.jpg';
import barbariansScene from './scenes/barbarians.jpg';
import burythehatchetScene from './scenes/burythehatchet.jpg';
import cobaltblueScene from './scenes/cobaltblue.jpg';
import creepsScene from './scenes/creeps.jpg';
import devilscircusScene from './scenes/devilscircus.jpg';
import gapewideopenScene from './scenes/gapewideopen.jpg';
import grandemalScene from './scenes/grandemal.jpg';
import hunterofthesunScene from './scenes/hunterofthesun.jpg';
import immortalScene from './scenes/immortal.jpg';
import kingtoadScene from './scenes/kingtoad.jpg';
import panaceaScene from './scenes/panacea.jpg';
import pennymanScene from './scenes/pennyman.jpg';
import strangerScene from './scenes/stranger.jpg';
import topsecretcrushScene from './scenes/topsecretcrush.jpg';
import waitingScene from './scenes/waiting.jpg';

export interface PageLink {
  /** What screen readers say, when the label alone is unclear. */
  spoken?: string;
  label: string;
  url: string;
}

export interface Video {
  /** The button's text. */
  label: string;
  /** Its YouTube id: the part after "v=" in its address. */
  id: string;
  /** The YouTube playlist it starts, for a series: the part after "list=". */
  list?: string;
  /** The ids of more videos to play after it. */
  then?: string[];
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
  /** Each gets a button that plays it on the page. */
  videos?: Video[];
  poster: string;
  /** The poster's width divided by its height. */
  shape: number;
  /** A picture from the title's video, wide enough to fill the page behind it. */
  scene?: string;
  /** Page background while this title is showing. Must be dark enough for white text. */
  color: string;
  /** Which page it's on. Films when left out. */
  kind?: 'series' | 'short';
  /** What Brent Jones and Joel Rook did on it. Nobody else is credited on the site. */
  credits?: { 'Brent Jones': string; 'Joel Rook': string };
}

/** The end of a title's address: "Devil’s Circus" is devils-circus. */
export const slugOf = ({ name }: Title) =>
  name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-');

/** Stands in for a missing description. Search engines don't get it. */
export const TO_COME = 'Description to come.';

/** In filmstrip order. */
export const titles: Title[] = [
  {
    name: 'King Toad',
    details: 'Drama, action. Feature length',
    rating: 'R',
    line: '“If I wasn’t so amused, I’d be deeply disturbed by your stupidity.”',
    description:
      'Inhabitants of a small town learn redemption comes at a price.',
    videos: [
      { label: 'Watch trailer', id: 'Xt9hNDcLugg' },
      { label: 'Watch full film', id: '0Lcej94zT4c' },
      {
        label: 'Behind the scenes',
        id: '1VOe1laJx9g',
        then: ['mIVjEFisMWs', 'PqDZHhnhqFE'],
      },
    ],
    poster: kingtoad,
    shape: 511 / 758,
    scene: kingtoadScene,
    color: '#33291f',
  },
  {
    name: 'Penny Man',
    details: 'Science fiction, drama. Feature length',
    rating: 'R',
    line: 'Time to save the world.',
    description: 'Only an insane young man can handle saving the world.',
    videos: [
      { label: 'Watch trailer', id: 'JLg-Lo2atI0' },
      { label: 'Watch full film', id: 'jZsTdzfgejA' },
      {
        label: 'Behind the scenes',
        id: 'xHxn8mRaQAQ',
        then: ['cMnPdb-iyoQ', 'SV-oZ4Yw-Wo', 'EYY2IkbvW4o'],
      },
    ],
    poster: pennyman,
    shape: 480 / 736,
    scene: pennymanScene,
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
    videos: [
      { label: 'Watch trailer', id: 'D05ojxqX7SY' },
      { label: 'Watch full film', id: 'T3sIx2z9EsA' },
    ],
    poster: creeps,
    shape: 720 / 1213,
    scene: creepsScene,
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
    videos: [
      { label: 'Watch trailer', id: 'APLXSCuFxXQ' },
      { label: 'Watch full film', id: 'aDgM_W1WJY0' },
    ],
    poster: topsecretcrush,
    shape: 677 / 600,
    scene: topsecretcrushScene,
    color: '#6b1210',
  },
  {
    name: 'Bury the Hatchet',
    details: 'Mystery, comedy. Feature length',
    rating: 'PG-13',
    line: 'This family is murder.',
    description:
      'A wealthy family exposes their true selves to get their hands on a massive inheritance.',
    videos: [
      { label: 'Watch trailer', id: 'TSOS5QmopTM' },
    ],
    poster: burythehatchet,
    shape: 720 / 1067,
    scene: burythehatchetScene,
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
    videos: [
      { label: 'Watch trailer', id: 'D8UgTNKBb-8' },
    ],
    poster: anathema,
    shape: 720 / 1048,
    scene: anathemaScene,
    color: '#4a2a0b',
  },
  {
    name: 'Panacea',
    details: 'Short film collection',
    line: 'From the macabre to the bizarre; the humorous to dramatic.',
    description:
      'This huge compilation of stories has something for everyone. Find it all here on Panacea.',
    videos: [
      { label: 'Watch trailer', id: 'C3icbqgxfqY' },
    ],
    poster: panacea,
    shape: 436 / 618,
    scene: panaceaScene,
    color: '#6a3f14',
  },
  {
    name: 'Black Rabbit',
    details: 'In production',
    line: 'Take a trip down the rabbit hole of death.',
    videos: [{ label: 'Watch trailer', id: 'jnWqYtBZwK4' }],
    // The trailer's picture, until there's a poster
    poster: blackrabbit,
    shape: 640 / 329,
    color: '#2b1830',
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
    videos: [
      { label: 'Watch trailer', id: 'HINJQOL-5Uo' },
      {
        label: 'Watch all episodes',
        id: 'r1-GRcBRn20',
        list: 'PLhdIghekTs8yY9H8O_bWS5NW0sPcdDfcl',
      },
    ],
    poster: devilscircus,
    shape: 341 / 523,
    scene: devilscircusScene,
    color: '#6b3705',
    kind: 'series',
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
    videos: [
      { label: 'Watch trailer', id: 'mY92gGC3E44' },
      {
        label: 'Watch all episodes',
        id: 'y_XbIb3VfmE',
        list: 'PLhdIghekTs8w0m3LM4RJ45A9yVfo3aKYU',
      },
    ],
    poster: stranger,
    shape: 720 / 917,
    scene: strangerScene,
    color: '#1f2d78',
    kind: 'series',
  },
  {
    name: 'Cobalt Blue',
    details: 'Web series',
    line: '“All my life I wanted to be a private investigator.”',
    description:
      'Jackson Hobbs is a private investigator who works by the codes set forth by characters such as Magnum P.I. and Simon & Simon. Join him and his unhinged partner as they take on whatever mysterious case they can get their hands on.',
    videos: [
      { label: 'Watch teaser', id: 'H0jToUWh1mM' },
      {
        label: 'Watch all episodes',
        id: 'VcKF47qpOAA',
        list: 'PLhdIghekTs8xL_iH0QQZbAlj5MZjw6hTI',
      },
    ],
    poster: cobaltblue,
    shape: 419 / 611,
    scene: cobaltblueScene,
    color: '#0b4c74',
    kind: 'series',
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
    videos: [
      { label: 'Watch trailer', id: 'NPQCkDd5_Vc' },
      {
        label: 'Watch season 1',
        id: 'pG8N07awbJ8',
        list: 'PLhdIghekTs8yejO2Sni0vx9xoXZUMO2LW',
      },
      { label: 'Watch season 2 trailer', id: 'VXtsGPrOSSg' },
      {
        label: 'Watch season 2',
        id: 'EJyAkDqORJI',
        list: 'PLhdIghekTs8zW5_kuXKy1Wh_2TonQxmzr',
      },
    ],
    poster: grandemal,
    shape: 326 / 523,
    scene: grandemalScene,
    color: '#36494c',
    kind: 'series',
    credits: {
      'Brent Jones': 'Director, executive producer, cinematographer, editor',
      'Joel Rook': 'Writer, plays John Doe',
    },
  },
  {
    name: 'Barbarians',
    details: 'Web series',
    description: TO_COME,
    videos: [
      { label: 'Watch “Something Wicked”', id: 'sw4RMTMlSAw' },
    ],
    poster: barbarians,
    shape: 720 / 1048,
    scene: barbariansScene,
    color: '#532410',
    kind: 'series',
    credits: {
      'Brent Jones': 'Director, writer, producer, cinematographer, editor',
      'Joel Rook': 'Writer, author of the novel',
    },
  },
  {
    name: 'Alien Hand',
    details: '8-minute short film',
    line: 'Listen to the hand…',
    description: 'From the Panacea short film collection.',
    videos: [{ label: 'Watch short film', id: '3_TAnIXznyc' }],
    poster: alienhand,
    shape: 492 / 720,
    scene: alienhandScene,
    color: '#0f3a18',
    kind: 'short',
  },
  {
    name: 'Waiting',
    details: '5-minute short film',
    description: 'From the Panacea short film collection.',
    videos: [{ label: 'Watch short film', id: 'HRoF-10zm_M' }],
    poster: waiting,
    shape: 492 / 720,
    scene: waitingScene,
    color: '#4a1220',
    kind: 'short',
  },
  {
    name: 'Immortal',
    details: '12-minute short film',
    description: 'From the Panacea short film collection.',
    videos: [{ label: 'Watch short film', id: 'XtXijSj8Fwg' }],
    // A still from the film, until there's a poster
    poster: immortal,
    shape: 1280 / 720,
    scene: immortalScene,
    color: '#4a3020',
    kind: 'short',
  },
  {
    name: 'Gape Wide Open',
    details: '1-minute short film',
    description: 'From the Anathema short film collection.',
    videos: [{ label: 'Watch short film', id: 'YXFClWqNWLY' }],
    poster: gapewideopen,
    shape: 538 / 720,
    scene: gapewideopenScene,
    color: '#343c4c',
    kind: 'short',
  },
  {
    name: 'Hunter of the Sun',
    details: 'Short film',
    description: 'From the Anathema short film collection.',
    videos: [{ label: 'Watch teaser', id: '5wJACYyjYDU' }],
    poster: hunterofthesun,
    shape: 492 / 720,
    scene: hunterofthesunScene,
    color: '#22401a',
    kind: 'short',
  },
];
