// Local-only persistence: favourites (phrase IDs) and the Quick mode preference.
// Nothing leaves the device. Every access tolerates missing, corrupt or blocked storage.

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

export const FAVOURITES_KEY = 'fake-fluent-favourites-v1';
export const QUICK_MODE_KEY = 'fake-fluent-quick-mode-v1';
/** Earlier prototype keys on the same origin, newest first. They share the stable ID space. */
export const LEGACY_FAVOURITES_KEYS = [
  'fake-fluent-curriculum-v2-wakaranai-favourites',
  'fake-fluent-curriculum-v2-favourites',
  'fake-fluent-exploration-favourites-v1',
] as const;

export type FavouritesProblem = '' | 'unreadable' | 'unavailable';

/** Returns null when the browser blocks storage entirely (for example some private modes). */
export function browserStorage(): StorageLike | null {
  try { return window.localStorage; } catch { return null; }
}

/** Unique integer IDs that exist in the current curriculum, or null if the value is not a JSON array of integers. */
export function parseFavourites(raw: string, known: ReadonlySet<number>): number[] | null {
  let value: unknown;
  try { value = JSON.parse(raw); } catch { return null; }
  if (!Array.isArray(value) || !value.every(id => Number.isInteger(id))) return null;
  // Only exact IDs survive: a retired ID is dropped, never mapped to another expression.
  return [...new Set(value as number[])].filter(id => known.has(id));
}

/**
 * Reads favourites. If this app has never saved, the newest readable legacy list is adopted (filtered to known IDs).
 * An unreadable current list is reported, not silently replaced; the caller decides what to tell the learner.
 */
export function loadFavourites(storage: StorageLike | null, known: ReadonlySet<number>): { ids: number[]; problem: FavouritesProblem } {
  if (!storage) return { ids: [], problem: 'unavailable' };
  try {
    const own = storage.getItem(FAVOURITES_KEY);
    if (own !== null) {
      const ids = parseFavourites(own, known);
      return ids ? { ids, problem: '' } : { ids: [], problem: 'unreadable' };
    }
    for (const key of LEGACY_FAVOURITES_KEYS) {
      const raw = storage.getItem(key);
      const ids = raw === null ? null : parseFavourites(raw, known);
      if (ids) return { ids, problem: '' };
    }
    return { ids: [], problem: '' };
  } catch {
    return { ids: [], problem: 'unavailable' };
  }
}

/** Returns false when the list could not be stored (it then lasts for this visit only). */
export function saveFavourites(storage: StorageLike | null, ids: readonly number[]): boolean {
  try { storage?.setItem(FAVOURITES_KEY, JSON.stringify(ids)); return !!storage; } catch { return false; }
}

export function loadQuickMode(storage: StorageLike | null): boolean {
  try { return storage?.getItem(QUICK_MODE_KEY) === '1'; } catch { return false; }
}

export function saveQuickMode(storage: StorageLike | null, on: boolean): void {
  try { storage?.setItem(QUICK_MODE_KEY, on ? '1' : '0'); } catch { /* Quick mode still works for this visit. */ }
}
