"use client";

import type { Phrase } from "@/types/phrase";
import { useFavorites } from "@/lib/favorites";
import FavoriteButton from "./FavoriteButton";
import SpeakButton from "./SpeakButton";

export default function PhraseDetailActions({ phrase }: { phrase: Phrase }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="flex items-center gap-2">
      <SpeakButton text={phrase.english} label="英語を再生" className="h-10 w-10" />
      <FavoriteButton
        active={isFavorite(phrase.id)}
        onToggle={() => toggleFavorite(phrase.id)}
        className="h-10 w-10"
      />
    </div>
  );
}
