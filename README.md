# 栄町食品店 — ローカルビジネス向けECサイトテンプレート

日本の小規模店舗（食品店・専門店など）向けの、再利用可能なECサイトテンプレートです。
デモとして神戸の食品店「栄町食品店」を実装しています。コンテンツはすべて `src/data/` に集約されており、データを差し替えるだけで別の店舗に転用できます。

## 技術スタック

- **React 19** + **TypeScript**
- **Vite 8**（React Compiler 有効）
- **SCSS Modules**（`src/styles/_tokens.scss` にデザイントークンを集約）
- **React Router 7**（SPA ルーティング）
- **Framer Motion**（アニメーション）
- **React Icons**

## セットアップ

```bash
npm install
npm run dev      # 開発サーバー（http://localhost:5173）
npm run build    # 型チェック（tsc -b）＋本番ビルド
npm run preview  # ビルド結果をプレビュー
npm run lint     # ESLint
```

## ページ構成

| パス | 内容 |
| --- | --- |
| `/` | トップページ |
| `/products` `/products/:slug` | 商品一覧・商品詳細 |
| `/cart` `/checkout` | カート・購入手続き（クーポン対応） |
| `/news` | お知らせ |
| `/store` | 店舗情報（Google マップ埋め込み） |
| `/contact` | お問い合わせ（電話・LINE リンク） |
| `/info/:slug` | 特商法・プライバシー・FAQ 等の法定ページ |
| `*` | 404 |

## 主な機能

- カート／購入手続き（クーポン割引・カード入力バリデーション）
- SEO 対応（ページ別メタ情報・OpenGraph・JSON-LD 構造化データ）
- GA4 アナリティクス（`.env` の環境変数で有効化）
- API キー不要の Google マップ埋め込み
- 日本のEC向け法定ページ（特商法表記・返品ポリシー・FAQ）

## 別の店舗への転用

コンテンツはすべて `src/data/` にあります。ここを編集するだけでリブランドできます。

- `store.ts` — 店舗名・住所・連絡先・営業情報
- `products.ts` / `categories.ts` — 商品と分類
- `news.ts` — お知らせ
- `info.ts` — 法定ページ本文
- `images.ts` — 画像アセット

配色・タイポグラフィ・余白などのデザインは `src/styles/_tokens.scss` の CSS 変数を変更してください。

<!-- ponytail: 実装済みの機能のみ記載。未実装の機能は追加時に追記する。 -->
