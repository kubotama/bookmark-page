# Bookmark Page

![CI](https://github.com/kubotama/bookmark-page/actions/workflows/ci.yml/badge.svg)

## 概要 (Overview)

個人的なブックマーク（リンク集）を管理・表示するためのWebアプリケーションです。
ブックマークにキーワードを関連付けて整理でき、Chrome 拡張機能から、開いているページをすぐに登録できます。

## 技術スタック (Tech Stack)

- **Frontend:** Vite, React, TypeScript, Tailwind CSS, TanStack Query, TanStack Router, dnd-kit
- **Backend:** Hono, Cloudflare Pages (Functions), TypeScript
- **Shared:** TypeScript (Zod schemas, domain types like BookmarkId, constants)
- **Database:** Cloudflare D1
- **Test:** Vitest, Testing Library

## 機能 (Features)

- **ブックマークの管理**
  - 一覧表示: データベースから取得したブックマークを一覧表示します。
  - 詳細表示・編集: 一覧の項目を選択すると、専用の詳細ページへ遷移し、タイトルと URL の更新、削除ができます。
  - 追加: API 経由、または Chrome 拡張機能から追加できます。新しいブックマークは、一覧の先頭に追加されます。
- **キーワードの管理**
  - キーワードの登録、更新、削除ができます。
  - ブックマークとキーワードの関連付け・解除は、ブックマーク詳細とキーワード詳細のどちらからでもできます。
  - キーワード詳細から、関連付けられたブックマークをまとめて開けます。
- **手動の並び替え**: ブックマークとキーワードの一覧画面で、ドラッグ＆ドロップ（キーボードでも可）により、好きな順に並び替えられます。並び順はデータベースに保存され、端末をまたいで共通です。
- **ナビゲーション**: ヘッダのリンクから、どの画面からでも、ブックマーク一覧とキーワード一覧へ移動できます。
- **ブラウザ拡張機能**: ブラウザから直接ブックマークを追加するための Chrome 拡張機能を提供します。
  - 開いているページのタイトルと URL を自動取得し、ワンクリックでブックマーク登録。

## 環境構築 (Getting Started)

### 前提条件 (Prerequisites)

- Node.js (v26.3.1以上必須)

### ディレクトリ構成 (Directory Structure)

```text
.
├── src/         # フロントエンド（React）
├── functions/   # バックエンド（Hono の API）、スキーマ、定数
├── shared/      # フロントエンドとバックエンドで共有する定数・部品
├── extension/   # Chrome 拡張機能
└── migrations/  # D1 のマイグレーション
```

### インストール (Installation)

```bash
npm install
```

### データベース (Database)

本プロジェクトでは **Cloudflare D1** を使用しています。

ローカル開発環境では、`wrangler` (Miniflare) によって D1 データベースがエミュレートされます。データベースの実体は `.wrangler` ディレクトリ内に保持されます。

初回、およびマイグレーション（`migrations/`）が追加されたときは、ローカルの D1 に適用します。

```bash
npx wrangler d1 migrations apply BOOKMARK_PAGE_DB --local
```

### 開発サーバー起動 (Development)

#### Web アプリケーション

Frontend (Vite) と Backend (Hono) を同時に起動します。`dist/` がない場合は、先に `npm run build` を実行してください。

```bash
npm run dev
```

起動後、以下のURLでアクセスできます：

| 用途                                  | URL                     |
| ------------------------------------- | ----------------------- |
| Frontend (Vite の開発用サーバー)      | `http://localhost:5300` |
| Backend API (Wrangler)                | `http://localhost:5302` |
| ビルド結果の確認 (`npx vite preview`) | `http://localhost:5301` |

ビルド結果を、本番に近い形で確認するには、`npm run build` を実行してから、`npm run dev:backend` を起動し、`http://localhost:5302` を開きます。

> [!NOTE]
> 他のアプリとポートが重ならないよう、既定値（5173、4173、8788、9229）から変更しています。
> ポートを変更するときは、次の箇所を合わせて直してください。
>
> - `wrangler.jsonc`: `dev.port`、`dev.inspector_port`
> - `vite.config.ts`: `server.port`、`preview.port`、プロキシの転送先（`target`）
> - `shared/constants/api.ts`: `DEFAULT_API_URL`
> - `extension/manifest.json`: `host_permissions`

> [!TIP]
> **キーワード詳細の「開く」でブックマークが開かない場合**
> 関連付けられた複数のブックマークをまとめて開くとき、ブラウザの「ポップアップブロック」機能によって制限されている可能性があります。その場合は、ブラウザの設定で本アプリのURL（例: `http://localhost:5300`）からの **「ポップアップとリダイレクト」を許可** してください。

### ビルド (Build)

#### Web アプリケーション

```bash
npm run build
```

#### ブラウザ拡張機能

```bash
npm run build:extension
```

ビルド成果物は `extension/dist-extension` に出力されます。Chrome の `chrome://extensions/` から「パッケージ化されていない拡張機能を読み込む」でこのディレクトリを選択してインストールしてください。

#### ページのブックマーク登録

1. ブックマークしたいページを開いた状態で、ツールバーの拡張機能アイコンをクリックします。
2. ポップアップが表示され、現在のページのタイトルと URL が自動的に入力されます。
3. APIのURLに、ブックマークの一覧画面のURLを入力します（ローカルの開発環境の既定値は `http://localhost:5302` です）。
4. APIのURLを保存ボタンをクリックして、APIのURLを保存します。
5. APIのURLを検証ボタンをクリックして、APIのURLが正しく入力されていることを確認します。正しく入力されている場合には、登録済みのブックマークの件数が表示されます。
6. 「保存する」ボタンをクリックすると、サーバーにブックマークが登録されます。

> [!NOTE]
> 本番環境は、Cloudflare Access で、自分だけがアクセスできるように制限しています。
> 拡張機能は、先にブラウザで Cloudflare Access の内側のページにアクセスして、認証が成功した後でのみ利用できます。

### デプロイ (Deploy)

Cloudflare Pages へデプロイします（`npx wrangler login` でログイン済みであること）。

1. 未適用のマイグレーションがあれば、**デプロイの前に**、本番の D1 へ適用します。

   ```bash
   npx wrangler d1 migrations apply BOOKMARK_PAGE_DB --remote
   ```

   適用の前に、バックアップを書き出しておくと安全です。書き出したファイルには、データが入っているので、Git に入れないでください。

   ```bash
   npx wrangler d1 export BOOKMARK_PAGE_DB --remote --output=backup.sql
   ```

2. デプロイします。

   ```bash
   npm run deploy
   ```

### コーディング規約チェック

プロジェクト全体のコーディング規約チェックを実行します。

```bash
npm run lint
```

### 型チェック (Type Check)

プロジェクト全体の型チェックを実行します。

```bash
npm run typecheck
```

### テスト (Testing)

プロジェクト全体で Vitest を使用した自動テストを実施しています。

#### テストの実行

- **全レイヤー（Web/Server/Extension）**: `npm run test`
- **カバレッジの確認**: `npm run test:coverage`

## 開発の進め方 (Contributing)

開発フロー、ブランチ名、PR の書き方などは、[CONTRIBUTING.md](./CONTRIBUTING.md) を参照してください。
