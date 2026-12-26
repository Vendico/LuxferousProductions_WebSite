import abduction from './stills/abduction.jpg';
import am130 from './stills/am130.jpg';
import bandthatquit from './stills/bandthatquit.jpg';
import boundbeneath from './stills/boundbeneath.jpg';
import deadweight from './stills/deadweight.jpg';
import eleven from './stills/eleven.jpg';
import grandmashouse from './stills/grandmashouse.jpg';
import inheadlights from './stills/inheadlights.jpg';
import lured from './stills/lured.jpg';
import miserysinkhole from './stills/miserysinkhole.jpg';
import onecityblock from './stills/onecityblock.jpg';
import rocknteaser from './stills/rocknteaser.jpg';
import rocknthestutter from './stills/rocknthestutter.jpg';
import sasquatch from './stills/sasquatch.jpg';
import thewoods from './stills/thewoods.jpg';
import unheardvoices from './stills/unheardvoices.jpg';
import alienhand from './stills/clips/alienhand.jpg';
import alreadydead from './stills/clips/alreadydead.jpg';
import basement from './stills/clips/basement.jpg';
import behindkingtoad from './stills/clips/behindkingtoad.jpg';
import brutalmurders from './stills/clips/brutalmurders.jpg';
import burying from './stills/clips/burying.jpg';
import crawled from './stills/clips/crawled.jpg';
import donttalk from './stills/clips/donttalk.jpg';
import hadenough from './stills/clips/hadenough.jpg';
import infrontofhim from './stills/clips/infrontofhim.jpg';
import makingkingtoad from './stills/clips/makingkingtoad.jpg';
import neverseen from './stills/clips/neverseen.jpg';
import promised from './stills/clips/promised.jpg';
import rockpaperscissors from './stills/clips/rockpaperscissors.jpg';
import selfishness from './stills/clips/selfishness.jpg';
import sidelined from './stills/clips/sidelined.jpg';
import target from './stills/clips/target.jpg';
import teleporter from './stills/clips/teleporter.jpg';
import unexplained from './stills/clips/unexplained.jpg';
import vampire from './stills/clips/vampire.jpg';
import whathappened from './stills/clips/whathappened.jpg';

export interface Clip {
  name: string;
  /** Who it's by or where it's from, and its length. */
  details?: string;
  /** Its YouTube id: the part after "v=" in its address. */
  id: string;
  /** A picture from the video, 16 by 9, or 9 by 16 in an upright gallery. */
  still: string;
}

/** A page of videos that have no posters or pages of their own. */
export interface Gallery {
  name: string;
  intro: string;
  /** Its videos are taller than they're wide, like YouTube Shorts. */
  upright?: boolean;
  clips: Clip[];
}

export const music: Gallery = {
  name: 'Music',
  intro: 'Music videos from Luxferous Productions.',
  clips: [
    {
      name: 'Eleven 11',
      details: 'Population: 0. 3 minutes',
      id: 'ebLQh0LyGBg',
      still: eleven,
    },
    {
      name: 'Misery Sinkhole',
      details: 'Population: 0. 3 minutes',
      id: '_wBytprAZEk',
      still: miserysinkhole,
    },
    {
      name: 'Bound Beneath the Earth',
      details: 'Population: 0. From the Devil’s Circus soundtrack. 5 minutes',
      id: 'SlcPRDjrrG4',
      still: boundbeneath,
    },
    {
      name: 'Unheard Voices',
      details: 'Population: 0. 2 minutes',
      id: '7EzSx36v0Dg',
      still: unheardvoices,
    },
    {
      name: 'The Band That Quit Before It Even Got Started',
      details: '2 minutes',
      id: 'fPCzsT8Qhw0',
      still: bandthatquit,
    },
    {
      name: 'In Headlights',
      details: 'Long Island High. An ode to Sheriff Fred from King Toad. 3 minutes',
      id: 'L8vvVHAffNA',
      still: inheadlights,
    },
    {
      name: 'Rockn’ the Stutter',
      details: 'One City Block, Mitch Sharp. 4 minutes',
      id: 'ZcIt5kur67o',
      still: rocknthestutter,
    },
    {
      name: 'Rockn’ the Stutter teaser',
      details: 'One City Block. 2 minutes',
      id: 'rP1MdcbQEmQ',
      still: rocknteaser,
    },
    {
      name: 'One City Block teaser',
      details: '2 minutes',
      id: 'kDWFHG3kFCQ',
      still: onecityblock,
    },
  ],
};

export const vintage: Gallery = {
  name: 'Vintage',
  intro: 'Early short films from the Luxferous Productions vintage collection.',
  clips: [
    {
      name: 'Dead Weight',
      details: '5 minutes',
      id: 'V7Vh1e7qhFs',
      still: deadweight,
    },
    {
      name: 'Abduction',
      details: '3 minutes',
      id: '5pjBwhPmNJw',
      still: abduction,
    },
    {
      name: 'Grandma’s House',
      details: '1 minute',
      id: 'vL2qQ2xPeM8',
      still: grandmashouse,
    },
    {
      name: 'The Woods',
      details: '2 minutes',
      id: 'cu2a1QSpEiQ',
      still: thewoods,
    },
    {
      name: '130AM',
      details: '4 minutes',
      id: 'FQu4C7W3vXw',
      still: am130,
    },
    {
      name: 'Amazing Discovery Made While Chummin’ for Sasquatch',
      details: '5 minutes',
      id: 'dYyO1tdCiu0',
      still: sasquatch,
    },
    {
      name: 'Exclusive Footage of Woman Being Lured and Kidnapped',
      details: '5 minutes',
      id: 'S6T_K-_a7eU',
      still: lured,
    },
  ],
};

export const clips: Gallery = {
  name: 'Clips',
  intro: 'Short moments from the films and web series.',
  upright: true,
  clips: [
    {
      name: 'What the Hell Happened?',
      id: 'eqDFhWWDaKc',
      still: whathappened,
    },
    {
      name: 'Don’t Talk to the Hand',
      id: 'd-z-BE-xwqg',
      still: donttalk,
    },
    {
      name: 'Serious Game of Rock, Paper, Scissors',
      details: 'From Gape Wide Open',
      id: 'rM37lndhamo',
      still: rockpaperscissors,
    },
    {
      name: 'These Pimps Were Sidelined',
      id: 'e_5Ux0x6hiA',
      still: sidelined,
    },
    {
      name: 'The Making of King Toad',
      id: 'mIVjEFisMWs',
      still: makingkingtoad,
    },
    {
      name: 'The Making of King Toad: Behind the Scenes',
      id: 'PqDZHhnhqFE',
      still: behindkingtoad,
    },
    {
      name: 'Discovery of Multiple Brutal Murders',
      id: 'TGsxbMYeX8A',
      still: brutalmurders,
    },
    {
      name: 'Your Selfishness Has Affected Others',
      id: 'LhXbmySX_i0',
      still: selfishness,
    },
    {
      name: 'Look at What Crawled in Their Bed',
      id: 'wkmSRotwKU0',
      still: crawled,
    },
    {
      name: 'Always Check Your Target Before Taking the Shot',
      id: 'lIG-lmZGyrM',
      still: target,
    },
    {
      name: '“I Got a Teleporter… Zap!!”',
      id: 'b1igBgQtZpA',
      still: teleporter,
    },
    {
      name: 'He Has Had Enough',
      id: 'hFZzJHXIT_U',
      still: hadenough,
    },
    {
      name: 'He Promised to Help Her',
      id: '5_Zg-EldUZM',
      still: promised,
    },
    {
      name: 'She Was Kidnapped in Front of Him',
      id: 'I6im5uLfK3Y',
      still: infrontofhim,
    },
    {
      name: 'These Two Were Never Seen Again',
      id: 'AJDPvAFpjYs',
      still: neverseen,
    },
    {
      name: 'She Was Already Dead',
      id: 't9IDkotURjA',
      still: alreadydead,
    },
    {
      name: 'She Should Have Avoided the Basement',
      id: '-s6Wu4QOUjI',
      still: basement,
    },
    {
      name: 'Locked in the Room with a Vampire',
      id: '-EIKnPxOe6I',
      still: vampire,
    },
    {
      name: 'Unexplained Force Takes Father',
      id: '1s1l3otaLRI',
      still: unexplained,
    },
    {
      name: 'Plan Ahead When Burying the Body',
      id: 'OnxxaxWBYw4',
      still: burying,
    },
    {
      name: 'Alien Hand',
      details: 'From the short film',
      id: 'Caw8QCUpsNM',
      still: alienhand,
    },
  ],
};
