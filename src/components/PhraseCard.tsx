"use client";

import Link from "next/link";
import type { Phrase } from "@/types/phrase";
import FavoriteButton from "./FavoriteButton";
import SpeakButton from "./SpeakButton";

export default function PhraseCard({
  phrase,
  isFavorite,
  onToggleFavorite,
}: {
  phrase: Phrase;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  return (
    <Link
      href={`/phrase/${phrase.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">
          {phrase.english}
        </h2>
        <div className="flex shrink-0 items-center gap-1.5">
          <SpeakButton text={phrase.english} />
          <FavoriteButton active={isFavorite} onToggle={onToggleFavorite} />
        </div>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{phrase.japanese}</p>
      <div className="flex flex-wrap gap-1.5">
        {phrase.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
