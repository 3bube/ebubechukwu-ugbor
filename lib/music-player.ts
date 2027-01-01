import { music } from '@/content/music';

/** Remembers visitors who turned the music off, so it doesn't start on their next visit. */
const STORAGE_KEY = 'music';

/** The moments when a browser may allow sound. iPhones allow it from the first touch, even a scroll. */
const INTERACTIONS = ['pointerdown', 'pointerup', 'keydown'] as const;

/** One player for the whole site, so the music carries on from page to page. */
let audio: HTMLAudioElement | null = null;
let playing = false;
let autoPlayTried = false;
let fadeTimer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function setPlaying(value: boolean) {
  if (playing === value) return;
  playing = value;
  for (const listener of listeners) listener();
}

function getAudio() {
  if (audio) return audio;
  const player = new Audio();
  // Download nothing until it actually plays.
  player.preload = 'none';
  player.src = music.src;
  player.loop = true;

  // Stay quiet while the visitor is in another tab.
  document.addEventListener('visibilitychange', () => {
    if (!playing) return;
    if (document.hidden) player.pause();
    else player.play().catch(handleBlocked);
  });

  audio = player;
  return player;
}

function handleBlocked(error: DOMException) {
  // AbortError only means it was paused again before it had loaded.
  if (error.name !== 'AbortError') setPlaying(false);
}

/** Changes the volume bit by bit. iPhones keep it at 1, so there it just waits and then finishes. */
function fadeTo(level: number, seconds: number, onDone?: () => void) {
  const player = getAudio();
  const from = player.volume;
  const startTime = performance.now();
  clearInterval(fadeTimer);
  fadeTimer = setInterval(() => {
    const progress = Math.min(1, (performance.now() - startTime) / (seconds * 1000));
    player.volume = from + (level - from) * progress;
    if (progress < 1) return;
    clearInterval(fadeTimer);
    onDone?.();
  }, 50);
}

function tryToStart(event?: Event) {
  // The music button does its own thing.
  if (event?.target instanceof Element && event.target.closest('[data-music-toggle]')) return;
  if (playing || document.hidden) return;

  const player = getAudio();
  player.play().then(
    () => {
      stopWaiting();
      setPlaying(true);
    },
    () => {
      // Not allowed yet, so the next touch or key press tries again.
    },
  );
}

function stopWaiting() {
  for (const type of INTERACTIONS) document.removeEventListener(type, tryToStart);
}

/**
 * Starts the music as early as the browser allows. Most block sound until the visitor touches the
 * page or presses a key, so if it can't start right away it starts then.
 */
export function autoPlayMusic() {
  if (autoPlayTried) return;
  autoPlayTried = true;
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'off') return;
  } catch {
    // Storage is blocked, so there is no saved choice.
  }

  for (const type of INTERACTIONS) document.addEventListener(type, tryToStart);
  tryToStart();
}

/** Browsers only allow sound after a click or key press, so call this from a click handler. */
export function startMusic() {
  stopWaiting();
  setPlaying(true);
  getAudio().play().catch(handleBlocked);
  fadeTo(1, 1);
}

export function toggleMusic() {
  const turningOn = !playing;
  try {
    if (turningOn) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, 'off');
  } catch {
    // Storage is blocked, so the choice only lasts until the page is closed.
  }

  if (turningOn) {
    startMusic();
  } else {
    setPlaying(false);
    fadeTo(0, 0.6, () => getAudio().pause());
  }
}

export const isMusicPlaying = () => playing;

export function subscribeToMusic(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
