/** In-memory copies of store collections for this browser tab (see usePlatformCollection). */

export interface StoredRecord<T> {
  id: string;
  sort: number;
  data: T;
}

export const COLLECTION_STORAGE_PREFIX = "proshikhon_collection:";

export function getCollectionStorage<T>(key: string): StoredRecord<T>[] | null {
  if (typeof window === "undefined" || !key) return null;
  try {
    const raw = localStorage.getItem(`${COLLECTION_STORAGE_PREFIX}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRecord<T>[]) : null;
  } catch (err) {
    console.error(`Failed to read ${key} from localStorage:`, err);
    return null;
  }
}

export function setCollectionStorage<T>(key: string, records: StoredRecord<T>[]) {
  if (typeof window === "undefined" || !key) return;
  try {
    // If collection is huge (e.g. audit logs or big lists), cache the first 100 records
    const toStore = records.length > 100 ? records.slice(0, 100) : records;
    const jsonStr = JSON.stringify(toStore);
    if (jsonStr.length > 400_000) {
      localStorage.setItem(`${COLLECTION_STORAGE_PREFIX}${key}`, JSON.stringify(records.slice(0, 25)));
    } else {
      localStorage.setItem(`${COLLECTION_STORAGE_PREFIX}${key}`, jsonStr);
    }
  } catch (err) {
    // Quota reached or storage disabled — safely fallback
    console.warn(`Could not cache ${key} to localStorage:`, err);
  }
}

export function removeCollectionStorage(key: string) {
  if (typeof window === "undefined" || !key) return;
  try {
    localStorage.removeItem(`${COLLECTION_STORAGE_PREFIX}${key}`);
  } catch {}
}

/** account|collection → last records seen from or saved to the server */
export const collectionMemory = new Map<string, StoredRecord<unknown>[]>();

/** Forget every loaded collection (on sign-out, so nothing stays in memory for the next person). */
export function clearCollectionMemory() {
  collectionMemory.clear();
}

