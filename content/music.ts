/** Background music. It starts by itself, and the music button turns it off. */
export const music = {
  /** To change the track, put another audio file in `public/audio` and update everything here. */
  src: '/audio/golden-rhythm.m4a',

  /** How loud it plays, from 0 to 1. */
  volume: 0.08,

  /** Shown in the footer. This track is only free to use if the credit stays on the site. */
  credit: {
    title: 'Golden Rhythm',
    artist: 'FSM Team',
    url: 'https://www.free-stock-music.com/fsm-team-golden-rhythm.html',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
};
