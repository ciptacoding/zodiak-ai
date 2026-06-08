import type { ZodiacSign } from "./zodiac";

export interface Reading {
  dateLabel: string;
  overview: string;
  love: string;
  career: string;
  wellness: string;
  mood: string;
  luckyNumber: number;
  luckyColor: string;
  energy: number; // 1-100 cosmic energy meter
}

/** A small, deterministic string hash (FNV-1a style). */
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Mulberry32 PRNG — deterministic stream from a 32-bit seed. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(next: () => number, arr: T[]): T {
  return arr[Math.floor(next() * arr.length)];
}

const OVERVIEW = [
  "The cosmos tilts in your favor today — momentum gathers behind even small intentions.",
  "A quiet shift in the stars asks you to trust your timing rather than force it.",
  "Today rewards courage over caution; one honest move opens an unexpected door.",
  "The planets favor reflection — clarity arrives once you stop chasing it.",
  "An old pattern loosens its grip, leaving room for something lighter to enter.",
  "Energy runs high and a little scattered; channel it into one thing that matters.",
];

const LOVE = [
  "Speak the thing you've been rehearsing — sincerity lands softer than you fear.",
  "Connection deepens when you listen for what isn't said aloud.",
  "A familiar bond gets a second wind; tend it with small, deliberate warmth.",
  "If single, your magnetism is quietly amplified — be where you feel most yourself.",
  "Release the need to be understood perfectly and let affection be enough.",
];

const CAREER = [
  "A detail you nearly overlooked becomes the key that unlocks the whole task.",
  "Lead with curiosity in conversations — questions earn you more than answers today.",
  "Steady, unglamorous effort compounds; finish what's already in motion.",
  "An ally notices your work from a distance — keep doing it well and let it speak.",
  "Resist the urge to overextend; one focused hour beats a frantic afternoon.",
];

const WELLNESS = [
  "Your body is asking for rhythm, not intensity — move gently and often.",
  "Hydrate, step outside, and let daylight reset a frayed nervous system.",
  "Protect your evening; rest is the discipline that makes everything else possible.",
  "Tension lives in your shoulders today — breathe into them and let it drain.",
  "Nourish yourself on purpose; small care now prevents a larger dip later.",
];

const MOOD = [
  "Quietly optimistic",
  "Grounded and clear",
  "Restless but inspired",
  "Tender and open",
  "Focused and bold",
  "Reflective",
  "Playfully curious",
];

/** Build a stable daily reading for a sign on a given ISO date (YYYY-MM-DD). */
export function readingFor(sign: ZodiacSign, isoDate: string): Reading {
  const next = rng(hash(`${sign.name}:${isoDate}`));
  // Advance the stream a few times so adjacent seeds diverge cleanly.
  next();
  next();

  const energy = 35 + Math.floor(next() * 61); // 35-95

  return {
    dateLabel: formatDate(isoDate),
    overview: pick(next, OVERVIEW),
    love: pick(next, LOVE),
    career: pick(next, CAREER),
    wellness: pick(next, WELLNESS),
    mood: pick(next, MOOD),
    luckyNumber: pick(next, sign.luckyNumbers),
    luckyColor: pick(next, sign.luckyColors),
    energy,
  };
}

function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Today's date as a local YYYY-MM-DD string. */
export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
