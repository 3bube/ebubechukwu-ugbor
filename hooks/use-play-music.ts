import { isMusicPlaying, startMusic } from '@/lib/music-player';

/** Starts the music when something is clicked. Does nothing if it's already playing. */
export const usePlayMusic = () => {
  const playMusic = () => {
    if (isMusicPlaying()) return;
    startMusic();
  };

  return { playMusic };
};
