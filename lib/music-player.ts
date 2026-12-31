import { music } from '@/content/music';

/** One player for the whole site, so the music carries on from page to page. */
let player: { audio: HTMLAudioElement; context: AudioContext; volume: GainNode } | null = null;
let playing = false;
let autoPlayTried = false;
let pauseTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

/** Remembers visitors who turned the music off, so it doesn't start on their next visit. */
const STORAGE_KEY = 'music';

function setPlaying(value: boolean) {
  playing = value;
  for (const listener of listeners) listener();
}

function createPlayer() {
  const audio = new Audio();
  // Download nothing until it actually plays.
  audio.preload = 'none';
  audio.src = music.src;
  audio.loop = true;

  // iPhones ignore `audio.volume`, so the loudness is set here instead.
  const context = new AudioContext();
  const volume = new GainNode(context, { gain: 0 });
  context.createMediaElementSource(audio).connect(volume).connect(context.destination);

  // Stay quiet while the visitor is in another tab.
  document.addEventListener('visibilitychange', () => {
    if (!playing) return;
    if (document.hidden) audio.pause();
    else start();
  });

  return { audio, context, volume };
}

function start() {
  if (!player) return;
  player.context.resume();
  player.audio.play().catch((error: DOMException) => {
    // AbortError only means it was paused again before it had loaded.
    if (error.name !== 'AbortError') setPlaying(false);
  });
}

function fadeTo(level: number, seconds: number) {
  if (!player) return;
  const { gain } = player.volume;
  const now = player.context.currentTime;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(gain.value, now);
  gain.linearRampToValueAtTime(level, now + seconds);
}

function turnOn(fadeSeconds: number) {
  player ??= createPlayer();
  stopWaiting();
  clearTimeout(pauseTimer);
  setPlaying(true);
  start();
  fadeTo(music.volume, fadeSeconds);
}

function onFirstInteraction(event: Event) {
  // The music button does its own thing, and some keys (like Escape) don't unlock sound.
  const onButton = event.target instanceof Element && event.target.closest('[data-music-toggle]');
  if (onButton || navigator.userActivation?.hasBeenActive === false) return;
  turnOn(5);
}

function stopWaiting() {
  document.removeEventListener('pointerup', onFirstInteraction);
  document.removeEventListener('keydown', onFirstInteraction);
}

/**
 * Starts the music as early as the browser allows. Most block sound until the visitor clicks, taps
 * or presses a key, so if it can't start right away it starts then.
 */
export function autoPlayMusic() {
  if (autoPlayTried) return;
  autoPlayTried = true;
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'off') return;
  } catch {
    // Storage is blocked, so there is no saved choice.
  }

  document.addEventListener('pointerup', onFirstInteraction);
  document.addEventListener('keydown', onFirstInteraction);

  // The sound system only reaches "running" here if the browser allows sound without a click.
  player ??= createPlayer();
  const { context } = player;
  setTimeout(() => {
    if (context.state === 'running' && !playing && !document.hidden) turnOn(5);
  }, 500);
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
    turnOn(2);
  } else if (player) {
    const { audio } = player;
    clearTimeout(pauseTimer);
    setPlaying(false);
    fadeTo(0, 0.8);
    pauseTimer = setTimeout(() => audio.pause(), 900);
  }
}

export const isMusicPlaying = () => playing;

export function subscribeToMusic(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
