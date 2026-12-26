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

export interface Clip {
  name: string;
  /** Who it's by or where it's from, and its length. */
  details: string;
  /** Its YouTube id: the part after "v=" in its address. */
  id: string;
  /** A picture from the video, 16 by 9. */
  still: string;
}

/** A page of videos that have no posters or pages of their own. */
export interface Gallery {
  name: string;
  intro: string;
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
    {
      name: 'The Band That Quit Before It Even Got Started',
      details: '2 minutes',
      id: 'fPCzsT8Qhw0',
      still: bandthatquit,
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
