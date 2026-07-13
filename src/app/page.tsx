import phrasesData from "@/data/phrases.json";
import type { Phrase } from "@/types/phrase";
import PhraseListClient from "@/components/PhraseListClient";

const phrases = phrasesData as Phrase[];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          英語表現コレクション
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          ネイティブが使うフレーズを集めて覚えよう
        </p>
      </header>
      <PhraseListClient phrases={phrases} />
    </div>
  );
}
