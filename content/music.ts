/** Background music. It starts by itself, and the music button turns it off. */
export const music = {
  /**
   * The track is already very quiet, because iPhones ignore any volume set by a website.
   * To change it, put another quiet audio file in `public/audio` and update everything here.
   */
  src: '/audio/golden-rhythm-quiet.m4a',

  /** Shown in the footer. This track is only free to use if the credit stays on the site. */
  credit: {
    title: 'Golden Rhythm',
    artist: 'FSM Team',
    url: 'https://www.free-stock-music.com/fsm-team-golden-rhythm.html',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    /** The licence asks you to say when the track has been changed. */
    note: 'volume lowered',
  },
};
