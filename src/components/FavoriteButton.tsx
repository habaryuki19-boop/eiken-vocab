"use client";

export default function FavoriteButton({
  active,
  onToggle,
  className = "",
}: {
  active: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-label={active ? "お気に入りから削除" : "お気に入りに追加"}
      aria-pressed={active}
      title={active ? "お気に入りから削除" : "お気に入りに追加"}
      className={`inline-flex items-center justify-center rounded-full border p-2 transition active:scale-95 ${
        active
          ? "border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-400"
          : "border-zinc-200 bg-white text-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      } ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s-6.716-4.35-9.428-8.06C.86 10.42 1.2 6.9 4.05 5.2a5.4 5.4 0 0 1 7.02 1.2l.93 1.1.93-1.1a5.4 5.4 0 0 1 7.02-1.2c2.85 1.7 3.19 5.22 1.48 7.74C18.716 16.65 12 21 12 21z"
        />
      </svg>
    </button>
  );
}
