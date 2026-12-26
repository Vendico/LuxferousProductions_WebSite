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

interface Award {
  /** What it won, "Nominated for ..." or "Official Selection". */
  honors: string[];
  /** Year and festival. */
  festival: string;
  /** Pages that confirm it, or the title's own pages. */
  links?: { label: string; url: string }[];
}

interface Credit {
  name: string;
  /** The job or character. Left out when it isn't known. */
  role?: string;
}

export interface Credits {
  crew?: Credit[];
  cast: Credit[];
  /** The title's IMDb page. */
  imdb?: string;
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
  poster: string;
  /** Page background while this title is showing. Must be dark enough for white text. */
  color: string;
  series?: boolean;
  /** Shown after the details. */
  year?: number;
  /** Shown under the filmstrip. Leave out until they are known. */
  credits?: Credits;
}

/** In filmstrip order. */
export const titles: Title[] = [
  {
    name: 'King Toad',
    details: 'Drama, action. Feature length',
    rating: 'R',
    line: "If I wasn't so amused, I'd be deeply disturbed by your stupidity.",
    description:
      'Inhabitants of a small town learn redemption comes at a price.',
    poster: kingtoad,
    color: '#33291f',
  },
  {
    name: 'Penny Man',
    details: 'Science fiction, drama. Feature length',
    rating: 'R',
    line: 'Time to save the world.',
    description: 'Only an insane young man can handle saving the world.',
    poster: pennyman,
    color: '#262a63',
    year: 2015,
    credits: {
      crew: [
        { name: 'Brent Jones', role: 'Director' },
        { name: 'Joel Rook', role: 'Writer' },
      ],
      cast: [
        { name: 'David Link' },
        { name: 'John Cockroft' },
        { name: 'Teri Austin' },
        { name: 'Andrew Ormiston' },
        { name: 'Timothy Grassi' },
        { name: 'Richie Lee' },
        { name: 'Luke Cockroft' },
        { name: 'David Marr' },
        { name: 'Sarah Dameron' },
        { name: 'Edward Brandt' },
      ],
    },
  },
  {
    name: 'Creeps',
    details: 'Horror, comedy. Feature length',
    rating: 'PG-13',
    line: "Scream all you like. It won't save you.",
    description:
      'A trio of teenagers decide to fight when monsters move into their town.',
    poster: creeps,
    color: '#343437',
    year: 2016,
    credits: {
      crew: [
        { name: 'Brent Jones', role: 'Director' },
        { name: 'Joel Rook', role: 'Writer' },
      ],
      cast: [
        { name: 'Mark Cockroft' },
        { name: 'Sam Hook' },
        { name: 'Luke Cockroft' },
        { name: 'Kolyn Marshall' },
        { name: 'Teri Austin' },
        { name: 'Helena Lee' },
        { name: 'Hemlock Knight' },
        { name: 'Troy Dunkle' },
        { name: 'Jared Hinde' },
        { name: 'Jerry Freeman' },
        { name: 'Ed Thompson' },
        { name: 'Sheri Lynn Baker' },
        { name: 'John Cockroft' },
      ],
    },
  },
  {
    name: 'Top Secret Crush',
    details: 'Action, comedy. Feature length',
    rating: 'PG-13',
    line: 'High stakes espionage collides with ordinary people.',
    poster: topsecretcrush,
    color: '#6b1210',
    credits: {
      cast: [
        { name: 'Brandon Johnson' },
        { name: 'Helena Lee' },
        { name: 'John Cockroft' },
        { name: 'Teri Austin' },
      ],
    },
  },
  {
    name: 'Bury the Hatchet',
    details: 'Mystery, comedy. Feature length',
    rating: 'PG-13',
    line: 'This family is murder.',
    description:
      'A wealthy family exposes their true selves to get their hands on a massive inheritance.',
    poster: burythehatchet,
    color: '#8a1111',
    credits: {
      crew: [
        { name: 'Brent Jones', role: 'Director' },
        { name: 'Joel Rook', role: 'Writer' },
        { name: 'Brent Jones', role: 'Executive producer' },
        { name: 'April Deweese', role: 'Co-producer' },
        { name: 'Brent Jones', role: 'Cinematographer' },
        { name: 'Brent Jones', role: 'Editor' },
        { name: 'Dylan Law', role: 'Poster' },
      ],
      cast: [{ name: 'James Norris' }, { name: 'Carmen Patterson' }],
    },
  },
  {
    name: 'Anathema',
    details: 'Short film collection',
    line: 'Are humans a curse?',
    description:
      'This short film collection portrays themes ranging from evil criminals to deadly diseases and revenge. Open your eyes and discover fear.',
    poster: anathema,
    color: '#4a2a0b',
  },
  {
    name: 'Panacea',
    details: 'Short film collection',
    line: 'From the macabre to the bizarre; the humorous to dramatic.',
    description:
      'This huge compilation of stories has something for everyone. Find it all here on Panacea.',
    poster: panacea,
    color: '#6a3f14',
  },
  {
    name: "Devil's Circus",
    details: 'Web series',
    line: 'A life of death forges them into cold hearted killers.',
    description:
      "Devil's Circus follows three murderers from childhood trauma to adulthood, on a rampage of home invasions, robbery, and brutality. Local law enforcement and the FBI always seem to be one step behind.",
    award: {
      honors: [
        'Outstanding Drama Series',
        'Outstanding Director in a Drama Series',
      ],
      festival: '2014 LA Webfest',
      links: [
        {
          label: 'See it at Moxie Cinema',
          url: 'https://www.moxiecinema.com/films/devils-circus',
        },
      ],
    },
    poster: devilscircus,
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
      links: [
        {
          label: 'See it on Facebook',
          url: 'https://www.facebook.com/profile.php?id=100066534623396',
        },
        {
          label: 'Stranger on IMDb',
          url: 'https://www.imdb.com/title/tt3564022/',
        },
      ],
    },
    poster: stranger,
    color: '#1f2d78',
    series: true,
  },
  {
    name: 'Cobalt Blue',
    details: 'Web series',
    line: 'All my life I wanted to be a private investigator.',
    description:
      'Jackson Hobbs is a private investigator who works by the codes set forth by characters such as Magnum P.I. and Simon & Simon. Join him and his unhinged partner as they take on whatever mysterious case they can get their hands on.',
    poster: cobaltblue,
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
      honors: ['Nominated for Outstanding Special/Visual Effects in a Drama'],
      festival: '2016 LA Webfest',
      links: [
        {
          label: 'See it on Facebook',
          url: 'https://www.facebook.com/photo/?fbid=759530187515295&set=a.381824000777575',
        },
        {
          label: 'Grande Mal on IMDb',
          url: 'https://www.imdb.com/title/tt4425140/',
        },
      ],
    },
    poster: grandemal,
    color: '#36494c',
    series: true,
    year: 2015,
    credits: {
      crew: [
        { name: 'Brent Jones', role: 'Director' },
        { name: 'Joel Rook', role: 'Writer' },
        { name: 'Brent Jones', role: 'Executive producer' },
        { name: 'Brent Jones', role: 'Cinematographer' },
        { name: 'Brent Jones', role: 'Editor' },
      ],
      cast: [
        { name: 'Joel Rook', role: 'John Doe' },
        { name: 'David Link', role: 'Man, Sirius and others' },
        { name: 'Sarah Rebottaro', role: 'Allie Hammond' },
        { name: 'John Cockroft', role: 'Carlin Astrid' },
        { name: 'Sheri Lynn Baker', role: 'Delilah' },
        { name: 'Jose Avendano', role: 'Simon' },
        { name: 'Edward Brandt' },
        { name: 'Ed Thompson', role: 'Silas Dover' },
        { name: 'Troy Dunkle', role: 'Belus' },
      ],
      imdb: 'https://www.imdb.com/title/tt4425140/',
    },
  },
  {
    name: 'Barbarians',
    details: 'Web series',
    description: 'Description to come.',
    poster: barbarians,
    color: '#532410',
    series: true,
    credits: {
      crew: [
        { name: 'Brent Jones', role: 'Director' },
        { name: 'Joel Rook', role: 'Writer, and author of the novel' },
        { name: 'Brent Jones', role: 'Writer' },
        { name: 'Brent Jones', role: 'Producer' },
        { name: 'Brent Jones', role: 'Cinematographer' },
        { name: 'Brent Jones', role: 'Editor' },
        { name: 'Matt Hyde', role: 'Composer' },
      ],
      cast: [
        { name: 'Brent Custer' },
        { name: 'Jordan Fox' },
        { name: 'Anthony Narvaez' },
        { name: 'John Creson' },
        { name: 'David Link' },
        { name: 'Edward Brandt' },
        { name: 'Sarah Dameron' },
        { name: 'Michael Stout' },
        { name: 'Lance Mellenbruch' },
      ],
    },
  },
];
