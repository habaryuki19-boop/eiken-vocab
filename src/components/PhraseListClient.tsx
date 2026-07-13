"use client";

import { useMemo, useState } from "react";
import type { Phrase } from "@/types/phrase";
import { useFavorites } from "@/lib/favorites";
import SearchBar from "./SearchBar";
import PhraseCard from "./PhraseCard";

type Tab = "all" | "favorites";

export default function PhraseListClient({ phrases }: { phrases: Phrase[] }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("all");
  const { isFavorite, toggleFavorite } = useFavorites();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return phrases.filter((phrase) => {
      if (tab === "favorites" && !isFavorite(phrase.id)) return false;
      if (!q) return true;
      return (
        phrase.english.toLowerCase().includes(q) ||
        phrase.japanese.includes(query.trim()) ||
        phrase.tags.some((tag) => tag.includes(query.trim()) || tag.toLowerCase().includes(q))
      );
    });
  }, [phrases, query, tab, isFavorite]);

  return (
    <div className="flex flex-col gap-4">
      <SearchBar value={query} onChange={setQuery} />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab("all")}
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
            tab === "all"
              ? "bg-indigo-600 text-white"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          すべて
        </button>
        <button
          type="button"
          onClick={() => setTab("favorites")}
          className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
            tab === "favorites"
              ? "bg-indigo-600 text-white"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          お気に入り
        </button>
      </div>

      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
          {tab === "favorites"
            ? "お気に入りに登録したフレーズはまだありません。"
            : "該当するフレーズが見つかりませんでした。"}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((phrase) => (
          <PhraseCard
            key={phrase.id}
            phrase={phrase}
            isFavorite={isFavorite(phrase.id)}
            onToggleFavorite={() => toggleFavorite(phrase.id)}
          />
        ))}
      </div>
    </div>
  );
}
