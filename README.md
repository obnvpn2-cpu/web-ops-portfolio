# web-ops-portfolio

Webエンジニア／フロントエンド領域への応募と、Web制作会社・開発会社への外部パートナー応募に使うポートフォリオです。
2019年から業務委託でWeb制作を始め、2021年以降は制作会社や新聞社でWeb制作・開発を担当しています。HTML、CSS、JavaScript、PHPによる既存Webの改修、API連携、管理画面とDBの連携、Web制作の実績を掲載しています。

公開ページ: https://obnvpn2-cpu.github.io/web-ops-portfolio/
外部パートナー向け: https://obnvpn2-cpu.github.io/web-ops-portfolio/partner/

## 掲載内容

- `/`：正社員応募用。経歴、実績、使用技術、現在の実務
- `/partner/`：外部パートナー応募用。対応可能な業務、稼働条件、案件の進め方、関連実績
- 実績はWeb開発・Web制作・業務自動化に分類（Chartbeat APIを使ったランキング機能の内製化、管理画面とDB連携、定期処理のPHP 8.3・ECS対応、特設ページ、キャンペーンLP、業務自動化）
- 個人開発のWebサービス（ポケドク、UmaBuild）。実務の実績とは別のセクションに掲載
- 実務と個人開発を分けた技術経験

## 技術構成

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- lucide-react

Next.js、TypeScriptはこのサイトと個人開発で使用しています。TypeScriptを実務経験としては掲載していません。
Reactは個人開発に加え、PHP / HTMLベースの既存ページを一部ずつコンポーネント化する実務でも使用しています。

## サイト構成

- トップページ、`/partner/`、ケーススタディ詳細の静的生成（`trailingSlash: true`）
- `data/`配下の型付きデータから実績と技術経験を表示し、トップと`/partner/`で同じデータ・コンポーネントを使用
- Client Componentはヘッダー（モバイルメニューの開閉）と、詳細ページの戻り先リンクのみ
- キーボード操作、フォーカス表示、`prefers-reduced-motion`への対応
- 375px、768px、1440pxを基準としたレスポンシブ設計

## 起動と確認

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run lint
npm run build
```

## 公開範囲

個人名、連絡先、職務経歴書、社内システムの設定値は掲載していません。
非公開案件は、対外的に説明できる担当範囲と技術構成に限定しています。
セキュリティ対応やクラウド移行についても、構成情報・脆弱性対応の内部情報は掲載せず、担当した業務範囲のみ記載しています。

## 公開制作実績

- [鉄平の「楽ゆる」トークイベント](https://kahoku.news/members/rakuyuru2026/)
- [宮城の高校入試 特設ページ](https://kahoku.news/exam/miyagi-hs/)
- [パンに、おやつに、寄りソイラテ](https://www.k-tounyu.jp/cp/soylatte/)
- [POLA 顔エステ アンケート風LP](https://www.pola.co.jp/esthe/special/questionnaire/)
