import { describe, expect, it } from 'vitest';
import {
  FAVOURITES_KEY, LEGACY_FAVOURITES_KEYS, QUICK_MODE_KEY, loadFavourites, loadQuickMode, parseFavourites, saveFavourites, saveQuickMode,
  type StorageLike,
} from './storage';

const known = new Set([0, 1, 4, 55]);
function memory(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data = { ...initial };
  return { data, getItem: key => data[key] ?? null, setItem: (key, value) => { data[key] = value; } };
}
const blocked: StorageLike = { getItem: () => { throw new Error('SecurityError'); }, setItem: () => { throw new Error('QuotaExceededError'); } };

describe('parseFavourites', () => {
  it('keeps unique known IDs in order and drops unknown or retired IDs', () => {
    expect(parseFavourites('[4,0,4,51,999]', known)).toEqual([4, 0]);
  });
  it('rejects anything that is not a JSON array of integers', () => {
    for (const raw of ['nope', '{}', '"0"', '[1.5]', '["1"]', '[null]']) expect(parseFavourites(raw, known)).toBeNull();
  });
});

describe('loadFavourites', () => {
  it('reads the current key', () => {
    expect(loadFavourites(memory({ [FAVOURITES_KEY]: '[1,55]' }), known)).toEqual({ ids: [1, 55], problem: '' });
  });
  it('starts empty with no saved data', () => {
    expect(loadFavourites(memory(), known)).toEqual({ ids: [], problem: '' });
  });
  it('migrates the newest readable legacy list without mapping retired IDs to other phrases', () => {
    const storage = memory({ [LEGACY_FAVOURITES_KEYS[1]]: '[0,51]', [LEGACY_FAVOURITES_KEYS[2]]: '[1]' });
    expect(loadFavourites(storage, known)).toEqual({ ids: [0], problem: '' }); // 51 (わかんない) is not turned into 55
    expect(storage.data[FAVOURITES_KEY]).toBeUndefined(); // reading never writes
  });
  it('skips an unreadable legacy list and tries the next one', () => {
    const storage = memory({ [LEGACY_FAVOURITES_KEYS[0]]: '{broken', [LEGACY_FAVOURITES_KEYS[2]]: '[1,15]' });
    expect(loadFavourites(storage, known)).toEqual({ ids: [1], problem: '' });
  });
  it('reports an unreadable current list instead of silently replacing it', () => {
    const storage = memory({ [FAVOURITES_KEY]: '{broken' });
    expect(loadFavourites(storage, known)).toEqual({ ids: [], problem: 'unreadable' });
    expect(storage.data[FAVOURITES_KEY]).toBe('{broken');
  });
  it('reports unavailable storage', () => {
    expect(loadFavourites(null, known).problem).toBe('unavailable');
    expect(loadFavourites(blocked, known).problem).toBe('unavailable');
  });
});

describe('saving', () => {
  it('writes favourites and reports blocked storage', () => {
    const storage = memory();
    expect(saveFavourites(storage, [0, 55])).toBe(true);
    expect(storage.data[FAVOURITES_KEY]).toBe('[0,55]');
    expect(saveFavourites(blocked, [0])).toBe(false);
    expect(saveFavourites(null, [0])).toBe(false);
  });
  it('remembers Quick mode and tolerates blocked storage', () => {
    const storage = memory();
    saveQuickMode(storage, true);
    expect(storage.data[QUICK_MODE_KEY]).toBe('1');
    expect(loadQuickMode(storage)).toBe(true);
    saveQuickMode(storage, false);
    expect(loadQuickMode(storage)).toBe(false);
    expect(() => saveQuickMode(blocked, true)).not.toThrow();
    expect(loadQuickMode(blocked)).toBe(false);
  });
});
