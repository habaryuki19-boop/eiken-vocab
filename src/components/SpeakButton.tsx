"use client";

import { useState, useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}
function getSnapshot() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
function getServerSnapshot() {
  return false;
}

export default function SpeakButton({
  text,
  label = "音声再生",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const supported = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [speaking, setSpeaking] = useState(false);

  function handleSpeak(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!supported) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={handleSpeak}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center rounded-full border border-indigo-200 bg-white p-2 text-indigo-600 transition hover:bg-indigo-50 active:scale-95 dark:border-indigo-900 dark:bg-zinc-900 dark:text-indigo-400 dark:hover:bg-zinc-800 ${
        speaking ? "animate-pulse" : ""
      } ${className}`}
    >
      {speaking ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M3 10v4h4l5 5V5L7 10H3z" />
          <path d="M16.5 12a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 16.5 12z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M3 10v4h4l5 5V5L7 10H3z" />
          <path d="M14 8.5v7a3.5 3.5 0 0 0 0-7z" />
          <path d="M16.5 6.5v11a6 6 0 0 0 0-11z" opacity="0.6" />
        </svg>
      )}
    </button>
  );
}
