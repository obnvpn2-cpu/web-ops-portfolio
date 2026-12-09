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
      "PHPによる外部APIのデータ取得とJSON生成、管理画面からDBを更新する機能のテーブル設計・SQL作成・実装を担当しました。Laravelは、Bladeによる既存テンプレートの改修の範囲で扱っています。",
    technologies: "PHP / Laravel Blade / MySQL（Aurora） / SQL / REST API / JSON",
  },
  {
    title: "定期処理・インフラ",
    description:
      "定期更新処理のPHP 8.3・ECS対応として、既存コードのGit管理への取り込み、CLI用の改修、Terraformでの定期実行設定の変更を担当し、ステージングで動作を確認しました。本番切替は別の担当者が実施しています。",
    technologies: "Docker / ECS（Fargate） / EventBridge Scheduler / Terraform / cron",
  },
  {
    title: "レビュー・テスト",
    description:
      "入力値検証、DB制約、脆弱性対応、CI設定などのコードレビューで不備を指摘し、不具合の再現・検証を行っています。PHPUnitでテストを追加・実行し、CloudWatchでの監視も追加しました。",
    technologies: "PHPUnit / CloudWatch / Git / GitHub / GitLab",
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
