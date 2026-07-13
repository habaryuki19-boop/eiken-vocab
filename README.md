# 英語表現コレクション

ネイティブが使う英語表現を集めて覚えるPWAアプリ。

## 技術構成

- Next.js (App Router) + TypeScript + Tailwind CSS
- データは `src/data/phrases.json` のローカルファイルで管理
- お気に入りは `localStorage` に保存
- Web Speech API (`speechSynthesis`) による音声再生
- PWA対応(`manifest.webmanifest` + Service Worker)

## 機能

1. フレーズ一覧(カード形式: 英語表現・日本語訳・タグ)
2. 検索バー(英語・日本語両方でフィルタ)
3. お気に入りボタン + お気に入りのみ表示タブ
4. 詳細ページ(ニュアンス解説・ネイティブ例文・TikTok動画リンク)
5. 音声再生ボタン

## セットアップ

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

## ビルド

```bash
npm run build
npm run start
```

## フレーズの追加

`src/data/phrases.json` に `Phrase` 型(`src/types/phrase.ts`)に沿ってオブジェクトを追加してください。
