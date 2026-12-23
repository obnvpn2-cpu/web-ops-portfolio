export type SkillItem = {
  name: string;
  note?: string;
};

export type SkillGroup = {
  label: string;
  description: string;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "フロントエンド実務",
    description: "既存サイトの制作・改修",
    items: [
      { name: "HTML" },
      { name: "CSS / Sass" },
      { name: "JavaScript" },
      { name: "jQuery" },
      { name: "React", note: "既存ページの部分的なReact化、画面・コンポーネントの改修" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    label: "サーバー・データ実務",
    description: "既存処理の調査、改修、データ連携",
    items: [
      { name: "PHP", note: "既存Webの改修、API連携、管理画面とDBの連携、PHP 8.3対応" },
      { name: "WordPress", note: "テーマ・既存機能の改修" },
      { name: "Laravel Blade", note: "既存テンプレートの改修" },
      { name: "MySQL / SQL", note: "SQL作成、DB連携、既存データの取得（Aurora）" },
      { name: "REST API / JSON", note: "API仕様の確認、取得、加工、画面表示" },
      { name: "PHPUnit", note: "テストの追加・実行" },
    ],
  },
  {
    label: "開発・運用実務",
    description: "既存環境での開発、定期処理、レビュー",
    items: [
      { name: "Git / GitHub / GitLab", note: "バージョン管理、コードレビュー" },
      { name: "Docker", note: "既存Docker環境での開発、定期処理のコンテナ対応" },
      { name: "AWS", note: "定期処理のECS（Fargate）対応、EventBridge Scheduler、CloudWatchを用いた監視対応" },
      { name: "Terraform", note: "定期実行設定の移行対応・レビュー" },
      { name: "cron", note: "定期取得、ログの保存と定期削除" },
    ],
  },
  {
    label: "AI活用実務",
    description: "既存の開発ルールに沿った実装・品質管理",
    items: [
      { name: "Claude Code / MCP", note: "Backlog・GitHubの情報参照、実装案の比較、コード改修、PRレビュー" },
      { name: "Hooks / レビュー実行ルール", note: "個人設定によるレビュー・セキュリティレビューの実施" },
      { name: "Playwright", note: "必要に応じたブラウザ検証。ステージングは自身でも目視確認" },
    ],
  },
  {
    label: "個人開発",
    description: "実務経験と誤認されないよう分けて記載",
    items: [
      { name: "TypeScript", note: "個人開発のWebサービス（ポケドク・UmaBuild）とこのポートフォリオで使用" },
      { name: "Next.js", note: "個人開発のWebサービス（ポケドク・UmaBuild）とこのポートフォリオで使用" },
      { name: "Cloudflare", note: "個人開発のWebサービスの公開環境（Workers・D1・R2）で使用" },
      { name: "Python / FastAPI", note: "UmaBuildの機械学習API（LightGBM）で使用" },
      { name: "AIツールを活用した開発", note: "個人開発ではAIコーディングツールを使って実装・レビューを進めています" },
    ],
  },
  {
    label: "業務自動化",
    description: "定型作業の整理と小規模な自動化",
    items: [
      { name: "Excel VBA" },
      { name: "Power Automate" },
      { name: "Google Apps Script", note: "Webアプリと定時処理の実装" },
      { name: "業務フロー整理" },
    ],
  },
];
