// Approved packaging and expressions for the rice ball artwork.

export const flavours = ['salmon', 'ume', 'tuna-mayo', 'kombu'] as const;
export type Flavour = (typeof flavours)[number];
export const flavourName: Record<Flavour, string> = { salmon: 'Salmon', ume: 'Pickled plum', 'tuna-mayo': 'Tuna mayo', kombu: 'Kelp' };

/** Flavours rotate by shelf position (0-based), as approved. */
export const flavourAt = (position: number): Flavour => flavours[(position + 1) % flavours.length];

export type Mood = 'plain' | 'happy' | 'shocked' | 'sleepy' | 'puzzled' | 'sorry';

/** Expression shown once a rice ball is unwrapped, keyed by phrase ID. Unlisted IDs stay plain. */
export const moods: Readonly<Record<number, Mood>> = {
  1: 'shocked', 2: 'shocked', 21: 'shocked', 3: 'puzzled', 6: 'puzzled',
  9: 'happy', 10: 'happy', 12: 'happy', 14: 'happy', 19: 'happy', 36: 'happy', 39: 'happy',
  8: 'sleepy', 13: 'sleepy', 17: 'sleepy', 11: 'sorry', 34: 'sorry', 22: 'puzzled', 27: 'puzzled', 31: 'puzzled',
  41: 'happy', 42: 'shocked', 43: 'puzzled', 44: 'happy', 45: 'shocked', 46: 'happy', 47: 'happy', 48: 'happy',
  49: 'sleepy', 50: 'puzzled', 52: 'puzzled', 53: 'happy', 54: 'sorry', 55: 'puzzled',
};

/** Session tally wording (humour). */
export const verdicts = ['pending', 'pending', 'loading', 'loading', 'suspiciously close', 'alarmingly confident'] as const;
export const verdictFor = (eaten: number) => verdicts[Math.min(Math.floor(eaten / 4), verdicts.length - 1)];
