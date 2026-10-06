/** In-memory copies of store collections for this browser tab (see usePlatformCollection). */

export interface StoredRecord<T> {
  id: string;
  sort: number;
  data: T;
}

/** account|collection → last records seen from or saved to the server */
export const collectionMemory = new Map<string, StoredRecord<unknown>[]>();

/** Forget every loaded collection (on sign-out, so nothing stays in memory for the next person). */
export function clearCollectionMemory() {
  collectionMemory.clear();
}
