import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import phrasesData from "@/data/phrases.json";
import type { Phrase } from "@/types/phrase";
import PhraseDetailActions from "@/components/PhraseDetailActions";
import SpeakButton from "@/components/SpeakButton";

const phrases = phrasesData as Phrase[];

function getPhrase(id: string) {
  return phrases.find((p) => p.id === id);
}

export function generateStaticParams() {
  return phrases.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const phrase = getPhrase(id);
  if (!phrase) return { title: "見つかりません" };
  return {
    title: `${phrase.english} | 英語表現コレクション`,
    description: phrase.japanese,
  };
}

export default async function PhraseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const phrase = getPhrase(id);
  if (!phrase) notFound();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        一覧へ戻る
      </Link>

      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{phrase.english}</h1>
            <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">{phrase.japanese}</p>
          </div>
          <PhraseDetailActions phrase={phrase} />
        </div>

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
      </div>

      <section className="flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          ニュアンス解説
        </h2>
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{phrase.nuance}</p>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          ネイティブの例文
        </h2>
        <ul className="flex flex-col gap-3">
          {phrase.nativeExamples.map((example, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-3 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-zinc-800/60"
            >
              <span className="text-zinc-700 dark:text-zinc-300">{example}</span>
              <SpeakButton text={example} label="例文を再生" />
            </li>
          ))}
        </ul>
      </section>

      {phrase.tiktokUrl && (
        <section className="flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            関連動画
          </h2>
          <a
            href={phrase.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M16.5 3c.4 2.2 1.9 3.9 4.2 4.2v3.1c-1.5 0-2.9-.5-4.2-1.4v6.6a5.6 5.6 0 1 1-4.9-5.5v3.2a2.4 2.4 0 1 0 1.7 2.3V3h3.2z" />
            </svg>
            TikTokで見る
          </a>
        </section>
      )}
    </div>
  );
}
