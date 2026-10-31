# Memento Grid

90年の人生を「1マス＝1週間」のグリッド（52列×90行＝4,680マス）で表示するWebアプリです。過ごした週と残りの週を一目で見られるようにしています。

![Memento Grid（デスクトップ）](./screenshot-desktop.png)

## 概要

「メメント・モリ（死を想え）」の考え方をもとにしたツールです。最初に生年月日を入れると、これまでに過ごした週が黒、今週が赤、これからの週が白で塗り分けられます。90歳までの残り時間を秒単位で数え続けるカウンターも表示します。

## 主な機能

- **ライフグリッド**: 52×90のマスに、過去・今週・未来の週を色分けして表示
- **リアルタイムカウンター**: 90歳の誕生日までの残り秒数と、消化した割合（%）を表示
- **週ごとのメモ**: 任意のマスをクリックすると、その週のメモを書き残せる
- **日本語 / English 切り替え**
- **リセット**: 生年月日とメモを消して最初からやり直せる
- データ（生年月日・メモ）はブラウザ内（localStorage）だけに保存

※ 寿命は一律90年として計算しています。

## 技術スタック

React 19 / TypeScript / Vite / Tailwind CSS（CDN）

外部APIは使っていません（vite.config.ts に `GEMINI_API_KEY` の設定欄がありますが、コード内では使っていません）。

## 動かし方

```bash
npm install
npm run dev   # http://localhost:3000
```

ビルドは `npm run build`（出力先は `dist/`）。

## スクリーンショット

| デスクトップ | モバイル |
| --- | --- |
| ![desktop](./screenshot-desktop.png) | ![mobile](./screenshot-mobile.png) |

※ サンプルの生年月日を入れてローカルで撮影したものです。

---

## English

**Memento Grid** shows a 90-year life as a 52 × 90 grid where each cell is one week. Enter your date of birth and it colors past weeks, the current week, and the weeks remaining.

- Life grid of 4,680 weeks (past / this week / future)
- Live countdown of seconds left until age 90, plus percentage used
- Click any week to save a note for it
- Japanese / English UI; data stays in the browser's localStorage
- Assumes a fixed 90-year lifespan

**Stack:** React 19, TypeScript, Vite, Tailwind CSS (CDN). No external APIs.

**Run:** `npm install` → `npm run dev`
