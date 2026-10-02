"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";

// Client side of the Platform Admin store (/api/platform/store/[collection]).
// `usePlatformCollection` behaves like `useState<T[]>` — screens update the
// array as usual — and every change is diffed and saved to the local server.

export type LoadStatus = "loading" | "ready" | "error";

interface Synced<T> {
  ref: T;
  json: string;
  sort: number;
}

const idOf = (item: unknown, index: number) => {
  const id = (item as { id?: unknown } | null)?.id;
  return id === undefined || id === null ? `idx-${index}` : String(id);
};

const SORT_STEP = 1000;

export function usePlatformCollection<T>(collection: string): [T[], Dispatch<SetStateAction<T[]>>, LoadStatus, () => Promise<void>] {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const synced = useRef(new Map<string, Synced<T>>());
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch(`/api/platform/store/${encodeURIComponent(collection)}`, { cache: "no-store" });
      const json = (await res.json()) as { ok: boolean; records?: { id: string; sort: number; data: T }[] };
      if (!json.ok || !json.records) throw new Error("load failed");
      const map = new Map<string, Synced<T>>();
      const list = json.records.map((r) => {
        map.set(r.id, { ref: r.data, json: JSON.stringify(r.data), sort: r.sort });
        return r.data;
      });
      synced.current = map;
      setItems(list);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [collection]);

  useEffect(() => {
    void load();
  }, [load]);

  // Push every change to the server once React has committed it.
  useEffect(() => {
    if (status !== "ready") return;
    const prev = synced.current;
    const next = new Map<string, Synced<T>>();
    const upserts: { id: string; sort: number; data: T }[] = [];

    // known sort keys of the current list, used to place new items between neighbours
    const ids = items.map(idOf);
    const known = ids.map((id) => prev.get(id)?.sort);
    for (let i = 0; i < items.length; i++) {
      const id = ids[i];
      const item = items[i];
      const old = prev.get(id);
      let sort = known[i];
      if (sort === undefined) {
        const before = i > 0 ? known[i - 1] : undefined;
        let after: number | undefined;
        for (let j = i + 1; j < items.length; j++) {
          if (known[j] !== undefined) {
            after = known[j];
            break;
          }
        }
        sort = before === undefined
          ? (after === undefined ? 0 : after - SORT_STEP)
          : after === undefined ? before + SORT_STEP : (before + after) / 2;
        known[i] = sort;
      }
      if (old && old.ref === item) {
        next.set(id, old);
        continue;
      }
      const json = JSON.stringify(item);
      next.set(id, { ref: item, json, sort });
      if (!old || old.json !== json) upserts.push({ id, sort, data: item });
    }
    const deletes = Array.from(prev.keys()).filter((id) => !next.has(id));
    synced.current = next;
    if (!upserts.length && !deletes.length) return;

    queue.current = queue.current
      .then(() =>
        fetch(`/api/platform/store/${encodeURIComponent(collection)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ upserts, deletes }),
        }),
      )
      .catch((err) => console.error(`Could not save ${collection}:`, err));
  }, [items, status, collection]);

  const reset = useCallback(async () => {
    await queue.current;
    await fetch(`/api/platform/store/${encodeURIComponent(collection)}`, { method: "DELETE" });
    await load();
  }, [collection, load]);

  return [items, setItems, status, reset];
}

/** A single settings-like document stored as one record (id "doc"). */
export function usePlatformDoc<T extends object>(
  collection: string,
  fallback: T,
): [T, Dispatch<SetStateAction<T>>, LoadStatus] {
  const [list, setList, status] = usePlatformCollection<T & { id: string }>(collection);
  const doc = useMemo(() => {
    if (!list[0]) return fallback;
    const { id: _id, ...rest } = list[0];
    return rest as unknown as T;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list]);
  const setDoc = useCallback<Dispatch<SetStateAction<T>>>(
    (update) =>
      setList((prev) => {
        const cur = prev[0] ? (({ id: _id, ...rest }) => rest as unknown as T)(prev[0]) : fallback;
        const value = typeof update === "function" ? (update as (p: T) => T)(cur) : update;
        return [{ ...value, id: "doc" }];
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setList],
  );
  return [doc, setDoc, status];
}

/** Combined status of several collections. */
export function combineStatus(...statuses: LoadStatus[]): LoadStatus {
  if (statuses.includes("error")) return "error";
  if (statuses.includes("loading")) return "loading";
  return "ready";
}
