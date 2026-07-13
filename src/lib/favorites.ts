"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "eiken-vocab:favorites";
const listeners = new Set<() => void>();
let cached: string[] | null = null;

function readFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function getSnapshot(): string[] {
  if (cached === null) {
    cached = readFromStorage();
  }
  return cached;
}

function getServerSnapshot(): string[] {
  return [];
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cached = readFromStorage();
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function setFavorites(ids: string[]) {
  cached = ids;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  listeners.forEach((listener) => listener());
}

export function useFavorites() {
  const favoritesArray = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleFavorite = useCallback((id: string) => {
    const set = new Set(getSnapshot());
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    setFavorites(Array.from(set));
  }, []);

  const isFavorite = useCallback(
    (id: string) => favoritesArray.includes(id),
    [favoritesArray]
  );

  return { favorites: favoritesArray, isFavorite, toggleFavorite };
}
