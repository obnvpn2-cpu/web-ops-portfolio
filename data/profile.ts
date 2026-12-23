export const profile = {
  role: "Web Engineer Portfolio",
  headline: "既存Webを読み解き、改善し、運用までつなげる。",
  summary:
    "既存のWebサイトや処理を調べ、HTML / CSS / JavaScript / PHPによる改修、API連携、管理画面とDBの連携、本番反映後の確認まで担当してきました。",
  career:
    "2019年から派遣での就業と並行してWeb制作の業務委託を始め、2021年以降は制作会社や新聞社でWeb制作・開発を担当しています。",
  currentPosition:
    "既存の画面やPHPの処理を調べ、動作を保ったまま改修する仕事が中心です。API連携、管理画面とDBの連携、定期処理のECS対応、コードレビューとテストを担当しています。",
  desiredWork:
    "Webエンジニアまたはフロントエンドエンジニアとして、既存Webの改修、API連携、管理画面やDB連携を含む開発に関わりたいと考えています。",
};

export const currentWork = [
  {
    title: "フロントエンド",
    description:
      "PHP / HTMLベースの既存ページを改修し、ページの一部をReactコンポーネントへ切り出す部分的なReact化も行っています。",
    technologies: "HTML / CSS / Sass / JavaScript / jQuery / React / Tailwind CSS",
  },
  {
    title: "サーバー・DB",
    description:
      "PHPによる外部APIのデータ取得とJSON生成、管理画面とDBを連携する機能の改修、SQL作成を担当しました。DB設計・設定の権限が必要な作業は社員と連携しています。Laravelは、Bladeによる既存テンプレートの改修の範囲で扱っています。",
    technologies: "PHP / Laravel Blade / MySQL（Aurora） / SQL / REST API / JSON",
  },
  {
    title: "定期処理・インフラ",
    description:
      "定期更新処理のPHP 8.3・ECS対応として、既存コードのGit管理への取り込み、CLI用の改修、定期実行設定の移行対応に携わり、ステージングで動作を確認しました。AWSの設定変更や本番切替など権限が必要な作業は社員が担当しています。",
    technologies: "Docker / ECS（Fargate） / EventBridge Scheduler / Terraform / cron",
  },
  {
    title: "レビュー・テスト",
    description:
      "入力値検証、DB制約、脆弱性対応、CI設定などのコードレビューで不備を指摘し、不具合の再現・検証を行っています。PHPUnitでテストを追加・実行し、CloudWatchを用いた監視対応にも携わりました。",
    technologies: "PHPUnit / CloudWatch / Git / GitHub / GitLab",
  },
  {
    title: "AIを活用した開発・レビュー",
    description: "Claude CodeとMCPでBacklog・GitHubの情報を参照し、Teams・Outlookの連絡や社内Wikiも確認して作業を整理します。複数の実装案から既存の設計方針に沿うものを選び、実装・差分確認・テストを実施。他の開発者のPRもレビューし、問題点を指摘しています。Hooksやレビュー実行ルールを個人設定し、セキュリティ関連の変更では専用レビューを実施。必要に応じてPlaywrightを使い、ステージングは自身でも目視確認します。コメント投稿・送信は自身で行います。",
    technologies: "Claude Code / MCP / Backlog / GitHub / Microsoft 365 / Hooks / Playwright",
  },
];

export const partner = {
  title: "Web制作・機能改修の業務委託",
  intro:
    "PHP・JavaScriptを使った既存サイトの機能改修やAPI連携、Web制作を担当してきました。現在の仕事を続けながら対応できる業務委託案件を探しています。",
  services: [
    "JavaScript・PHPによる既存サイトの機能追加・改修",
    "API連携、データ取得・加工・画面表示",
    "HTML・CSSによるサイト制作、LP実装",
    "WordPressのテーマ・既存機能改修",
    "Excel VBA・GASなどを用いた業務自動化",
  ],
  servicesNote:
    "React・Next.jsによる小規模な機能追加や画面改修は、個人開発と既存ページの部分的なReact化の経験をもとに、案件の内容に応じてご相談させてください。",
  conditions: [
    "週10時間程度",
    "平日夜間・土日を中心に対応",
    "リモートでの作業",
    "案件単位・継続改修ともに相談可",
    "作業範囲と納期を事前に確認できる案件を希望",
  ],
  process:
    "作業内容や納期を事前に確認し、納品方法や動作確認の範囲も案件ごとに相談します。",
};
