export const categories = ["Web開発", "Web制作", "業務自動化"] as const;
export const featuredSlug = "chartbeat-ranking";

export type CaseStudy = {
  slug: string;
  category: (typeof categories)[number];
  title: string;
  label: string;
  period: string;
  type: string;
  summary: string;
  sourceUrl?: string;
  thumbnail?: { src: string; alt: string };
  confidentiality: string;
  problem: string;
  responsibilities: string[];
  role: string;
  team?: string;
  constraints?: string[];
  processTitle?: string;
  process: Array<{
    title: string;
    description: string;
  }>;
  approach?: string;
  result: string;
  outcomes?: string[];
  technologies: string[];
  learned?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "chartbeat-ranking",
    category: "Web開発",
    title: "Chartbeat APIを使った記事ランキング機能の内製化",
    label: "主要ケーススタディ",
    period: "2026年6月〜10月",
    type: "API連携 / 定期取得 / 運用設計",
    summary:
      "Chartbeat APIからデータを定期的に取得し、記事ランキングとして表示する機能を実装しました。",
    confidentiality:
      "社内案件のため、公開できる担当範囲と技術構成のみ掲載しています。APIキーや取得データは掲載していません。",
    problem:
      "記事ランキングの表示に使っていた外部のランキングサービスの動作が不安定になっていました。",
    responsibilities: ["API利用制限の調査", "PHPでのデータ取得・JSON生成", "JavaScriptでの表示", "定期更新・ログ処理", "CORSの原因特定", "本番反映"],
    role:
      "代替手段の調査から、取得・表示の実装、定期更新の設定、本番反映後の動作確認まで担当しました。",
    team:
      "社内担当者と要件や表示を確認しながら進めました。CORSの設定は設定担当者と連携して対応しました。",
    constraints: [
      "APIの利用制限を超えない更新方法にする",
      "取得に失敗してもランキング表示を止めない",
    ],
    process: [
      {
        title: "API仕様と利用制限の調査",
        description: "Chartbeat APIの仕様、取得できるデータ、利用制限を調べ、既存のランキング表示を置き換えられるか確認しました。",
      },
      {
        title: "取得方法の設計",
        description: "利用制限を考慮し、ページ表示ごとにAPIを呼ばず、cronで定期的にデータを取得する方法にしました。",
      },
      {
        title: "データ取得・JSON生成",
        description: "PHPでAPIからデータを取得し、表示に必要な形に加工したJSONを生成しました。",
      },
      {
        title: "画面表示",
        description: "生成したJSONをJavaScriptで読み込み、ランキングとして表示しました。",
      },
      {
        title: "失敗時の継続表示とログ",
        description: "取得に失敗した場合は前回取得したデータを表示します。定期実行のログを保存し、古いログは定期的に削除しています。",
      },
      {
        title: "CORSの原因特定",
        description: "表示時に発生したCORSのエラーについて原因を特定し、設定担当者と連携して対応しました。",
      },
    ],
    approach:
      "画面アクセスのたびにAPIを呼ばず、定期的な取得と前回データの保持を組み合わせました。取得に失敗してもランキングが空にならないことを優先しています。",
    result:
      "従来の外部ランキングサービスを、Chartbeat APIから取得したデータを使う自社実装に置き換え、本番公開しました。表示速度について社内担当者から好評を得ました。",
    outcomes: [
      "API取得失敗時も前回データで表示を継続",
      "定期更新とログの保存・削除を含めて運用",
      "CORSの原因を特定し、設定担当者と連携して対応",
    ],
    technologies: ["PHP", "JavaScript", "Blade", "Chartbeat API", "JSON", "cron"],
    learned:
      "データを取得する処理だけでなく、取得に失敗したときの表示やログの扱いまで先に決めておく必要がありました。",
  },
  {
    slug: "content-admin-db",
    category: "Web開発",
    title: "コンテンツ管理画面とDB連携の改修",
    label: "社内システム",
    period: "2026年9月〜11月",
    type: "管理画面 / DB連携 / テスト",
    summary:
      "記事並び替え用の管理画面を公開したほか、開発者によるファイル更新が必要だった処理を、管理画面からDBを更新する方式に改修しました。",
    confidentiality:
      "社内システムのため、DB構造や設定値は掲載していません。機能ごとの担当範囲と公開状況のみ記載しています。",
    problem:
      "一部の項目は、内容を変えるたびに開発者がファイルを更新する必要がありました。",
    responsibilities: ["管理画面の実装", "SQL作成", "PHP実装", "PHPUnitでのテスト", "CloudWatchでの監視対応"],
    role: "管理画面の実装、DB連携機能のSQL作成、会員向けデータ公開機能の改修・テスト・監視対応などを担当しました。DB設計・設定の権限が必要な作業は社員と連携しています。",
    processTitle: "機能ごとの担当",
    process: [
      {
        title: "記事並び替え用の管理画面（公開済み）",
        description: "記事の並び順を管理画面から変更できる機能を実装し、公開しました。",
      },
      {
        title: "管理画面からのDB更新（ステージング確認済み）",
        description:
          "開発者によるファイル更新が必要だった項目を、管理画面からDBを更新する方式に改修しました。SQL作成、PHP実装を担当し、ステージング環境で動作を確認しています。",
      },
      {
        title: "会員向けデータ公開機能（ページは公開済み）",
        description:
          "会員向けデータ公開機能では、DB応答不良時に他のページへの影響を抑える処理の実装、PHPUnitによるテスト追加、CloudWatchを用いた監視対応に携わりました。対象ページは公開済みです。",
      },
    ],
    result:
      "記事並び替え用の管理画面は公開済みです。DB更新機能はステージングでの確認まで完了しています。",
    technologies: ["PHP", "MySQL（Aurora）", "SQL", "PHPUnit", "CloudWatch", "Terraform"],
  },
  {
    slug: "ecs-php83-batch",
    category: "Web開発",
    title: "定期更新処理のPHP 8.3・ECS対応",
    label: "社内システム",
    period: "2026年10月〜11月",
    type: "定期処理 / コンテナ / Terraform",
    summary:
      "AWS ECSへの移行に合わせて、既存の定期更新処理をPHP 8.3とECS上で動かせるよう改修しました。",
    confidentiality: "社内システムのため、構成や設定値は掲載していません。担当した作業のみ記載しています。",
    problem: "ECSへの移行に合わせて、既存の定期更新処理をPHP 8.3とコンテナ環境で動かす必要がありました。",
    responsibilities: ["既存コードのGit管理", "CLI用の改修", "PHP 8.3対応", "定期実行設定の移行対応", "ステージングでの動作確認"],
    role: "移行作業のうち、定期更新処理の改修と定期実行設定の移行対応に携わりました。AWSの設定変更や本番切替など権限が必要な作業は社員が担当しています。",
    processTitle: "担当した作業",
    process: [
      {
        title: "Git管理への取り込み",
        description: "既存の処理コードをGit管理に取り込みました。",
      },
      {
        title: "CLI用の改修とPHP 8.3対応",
        description: "コンテナからコマンドとして実行できるよう処理をCLI用に改修し、PHP 8.3で動くよう対応しました。",
      },
      {
        title: "定期実行設定の移行対応",
        description: "Terraformによる定期実行設定（EventBridge Scheduler）の移行対応に携わりました。",
      },
      {
        title: "ステージングでの確認",
        description: "ステージング環境で、正常時と異常時の動作を確認しました。",
      },
    ],
    result: "ステージングで正常時・異常時の動作を確認し、本番切替は別の担当者が実施しました。",
    technologies: ["PHP 8.3", "Docker", "ECS / Fargate", "EventBridge Scheduler", "Terraform", "Git"],
  },
  {
    slug: "rakuyuru-2026",
    category: "Web制作",
    title: "鉄平の「楽ゆる」トークイベントLP",
    label: "公開案件",
    period: "2026",
    type: "会員向けイベントLP / 特設ページ",
    sourceUrl: "https://kahoku.news/members/rakuyuru2026/",
    thumbnail: { src: "/images/rakuyuru-2026.png", alt: "鉄平の「楽ゆる」トークイベントLPの画面" },
    summary: "担当者へのヒアリングから、ページ構成、デザインの方向性の整理、技術選定、実装、本番公開まで主担当として対応したイベントLPです。",
    confidentiality: "公開ページで確認できる情報と担当範囲のみ掲載。社内の制作フロー、数値、未公開情報は掲載していません。",
    problem: "会員向けトークイベントの内容、応募方法、有料プランとの関係を、短期間で分かりやすく伝える必要がありました。",
    responsibilities: ["ヒアリング", "構成設計", "デザイン方向性整理", "技術選定", "実装", "本番公開"],
    role: "担当者の要望を整理し、ページ内容・見せ方・実装方法を決めながら公開まで対応。",
    team: "担当者と確認を重ねながら進行。実装・公開作業は主担当として対応。",
    constraints: [
      "既存サイトの会員導線やブランドトーンと矛盾しないこと",
      "イベント内容、応募方法、プラン案内を1ページ内で迷わず読めること",
    ],
    process: [
      { title: "要件整理", description: "誰に何を伝えたいページか、応募までに必要な情報は何かを担当者に確認しました。" },
      { title: "構成と見せ方の設計", description: "イベント概要、登壇者、抽選会、応募方法、有料プランの情報を、読者が応募を判断する順番に並べました。" },
      { title: "実装と公開", description: "既存サイト上で公開できる形に落とし込み、表示確認と修正を経て本番公開しました。" },
    ],
    result: "イベント内容、登壇者、抽選会、応募方法、有料プランへの導線を1ページに整理して公開しました。",
    technologies: ["HTML", "CSS", "JavaScript", "既存CMS / 公開環境", "レスポンシブ対応"],
  },
  {
    slug: "miyagi-high-school-exam",
    category: "Web制作",
    title: "宮城の高校入試 特設ページ",
    label: "公開案件",
    period: "2026",
    type: "受験情報ページ / ニュース連携",
    sourceUrl: "https://kahoku.news/exam/miyagi-hs/",
    thumbnail: { src: "/images/miyagi-high-school-exam.png", alt: "宮城の高校入試 特設ページの画面" },
    summary: "ページ要望をもとにデザインし、最新ニュースをMySQLデータベースと連携して表示する受験情報ページです。",
    confidentiality: "公開ページで確認できる情報と担当範囲のみ掲載。DB構造の詳細、管理画面、社内運用情報は掲載していません。",
    problem: "高校入試に関するニュース、倍率、問題と解説、関連リンクを、受験生や保護者が探しやすい形でまとめる必要がありました。",
    responsibilities: ["要望整理", "デザイン", "ページ実装", "MySQL連携", "ニュース表示", "本番公開"],
    role: "ページ要望をもとに情報設計とデザインを行い、最新ニュース部分のDB連携を含めて実装。",
    team: "要望元と確認しながら進行。デザイン・実装・ニュース連携は主担当として対応。",
    constraints: [
      "受験関連情報を迷わず探せる構成にすること",
      "最新ニュースを手動更新だけに依存しないこと",
    ],
    process: [
      { title: "情報カテゴリの整理", description: "最新ニュース、出願倍率、問題と解説、おすすめ記事、関連リンクを探しやすい単位に分けました。" },
      { title: "デザインと導線設計", description: "受験生・保護者が必要な情報にすぐ到達できるよう、見出しとセクションの優先度を整理しました。" },
      { title: "ニュース連携の実装", description: "最新ニュースをMySQLのDBと連携し、関連ニュースをページ上に表示できる構成にしました。" },
    ],
    approach: "固定の受験情報とニュース枠を分け、ニュース枠はDB連携で新しい記事が自動で反映されるようにしました。",
    result: "宮城県の高校入試に関するニュース、倍率、問題と解説、関連リンクをまとめた特設ページとして公開しました。",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "既存CMS / 公開環境"],
  },
  {
    slug: "soylatte-campaign-lp",
    category: "Web制作",
    title: "豆乳キャンペーン特設サイト",
    label: "公開制作実績",
    period: "過去実務",
    type: "ブランドサイト内キャンペーンLP",
    sourceUrl: "https://www.k-tounyu.jp/cp/soylatte/",
    summary: "ブランドサイト内のキャンペーン特設ページとして、コーディングと演出実装を担当したLPです。",
    confidentiality: "公開ページで確認できる情報と担当範囲のみ掲載しています。",
    problem: "キャンペーンの世界観を保ちながら、レシピや商品訴求をスマートフォンでも見やすく伝える必要がありました。",
    responsibilities: ["LPコーディング", "レスポンシブ調整", "演出実装", "表示確認"],
    role: "デザイン意図を崩さず、ブランドサイト内で公開できるLPとして実装を担当。",
    team: "制作チーム内で担当範囲を分担し、コーディング領域を担当。",
    process: [
      { title: "デザイン意図の確認", description: "訴求内容、見せたい順番、動きを入れる箇所を確認しました。" },
      { title: "レスポンシブ実装", description: "画像・テキスト・導線が画面幅に応じて崩れないよう調整しました。" },
      { title: "演出と表示確認", description: "GSAPによる動きを、レシピや商品情報を読む流れを妨げない範囲に絞って加え、主要ブラウザとスマートフォン幅で表示を確認しました。" },
    ],
    result: "レシピや商品訴求を1ページで確認できる特設LPとして公開されました。",
    technologies: ["HTML", "CSS", "JavaScript", "Webpack", "GSAP", "レスポンシブ対応"],
  },
  {
    slug: "pola-questionnaire-lp",
    category: "Web制作",
    title: "POLA 顔エステ アンケート風LP",
    label: "公開制作実績",
    period: "過去実務",
    type: "アンケート風LP / インタラクション実装",
    sourceUrl: "https://www.pola.co.jp/esthe/special/questionnaire/",
    summary: "3問アンケートの表示切り替えや診断導線を含む、化粧品メーカーのLP実装を担当した事例です。",
    confidentiality: "公開ページで確認できる情報と担当範囲のみ掲載しています。",
    problem: "肌悩みに合わせたケアへ誘導するため、質問に答えながら自然に読み進められるLPにする必要がありました。",
    responsibilities: ["LPコーディング", "jQueryによる表示切り替え", "レスポンシブ調整", "表示確認"],
    role: "デザインをもとに、アンケート形式の操作部分を含めてページ実装を担当。",
    team: "制作チーム内で担当範囲を分担し、コーディングとインタラクション実装を担当。",
    constraints: [
      "質問の進行が分かりやすいこと",
      "スマートフォンでも選択肢を押しやすいこと",
    ],
    process: [
      { title: "画面遷移の整理", description: "質問、選択肢、結果表示の流れを確認し、実装上の状態を整理しました。" },
      { title: "表示切り替えの実装", description: "jQueryで質問ごとの表示・非表示を制御し、ユーザーが迷わず進めるよう調整しました。" },
      { title: "レスポンシブ確認", description: "スマートフォン幅でも選択肢、文章、CTAが読みやすく押しやすいか確認しました。" },
    ],
    result: "肌悩みからケア提案へ進めるアンケート型LPとして公開されました。",
    technologies: ["HTML", "CSS", "Sass", "JavaScript", "jQuery", "レスポンシブ対応"],
  },
  {
    slug: "website-operations-improvement",
    category: "Web制作",
    title: "自社Webサイト運用改善",
    label: "運用改善",
    period: "過去実務",
    type: "Webサイト運用 / 改善",
    summary: "更新依頼の内容と確認観点を整理し、既存ページの修正と確認を進めやすくした事例です。",
    confidentiality: "守秘義務に配慮し、社名・数値・個別案件名は抽象化しています。",
    problem: "更新依頼の背景や確認観点が散らばり、修正後の確認や再依頼に時間がかかりやすい状態でした。",
    responsibilities: ["更新内容の整理", "既存ページの修正", "確認手順の見直し"],
    role: "既存ページの構造把握、修正対応、確認観点の整理を担当。",
    team: "社内担当者からの依頼を受け、必要に応じて確認しながら進行。",
    process: [
      { title: "依頼内容の分解", description: "目的、変更箇所、確認観点に分け、作業前に認識を揃えました。" },
      { title: "既存構造を踏まえた修正", description: "既存HTML / CSS / CMS構造を確認し、影響範囲を抑えて修正しました。" },
      { title: "確認観点の整理", description: "表示確認、リンク確認、差し替え漏れなどをチェックしやすい形にしました。" },
    ],
    result: "担当者間で作業内容を共有しやすくなり、更新時の確認漏れや手戻りを減らす運用に近づけました。",
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "WordPress"],
  },
  {
    slug: "business-automation",
    category: "業務自動化",
    title: "Excel VBA / Power Automate / GASによる業務自動化",
    label: "業務自動化",
    period: "過去実務・現在の実務",
    type: "業務改善 / 自動化",
    summary: "定型的な転記・通知・確認作業をExcel VBAやPower Automateで自動化したほか、GASでニュースレターのプレビュー用Webアプリと定時処理を実装しました。",
    confidentiality: "社内業務に関わるため、具体的な業務名・データ内容・数値は掲載していません。",
    problem: "定型的な転記・通知・確認作業が多く、作業者ごとの手順差や時間負担が発生していました。",
    responsibilities: ["業務フローの整理", "自動化対象の切り分け", "VBA・Power Automateでのツール作成", "GASでのWebアプリ・定時処理の実装"],
    role: "現場作業の流れを確認し、自動化しやすい部分を切り出して実装。",
    team: "利用者に手順や困りごとを確認しながら、実際に使える形へ調整。",
    constraints: ["利用者が普段使うツール内で完結すること", "例外時に手作業へ戻せること"],
    process: [
      { title: "業務フロー確認", description: "どこで時間がかかり、どこでミスが起きやすいかを確認しました。" },
      { title: "自動化範囲の切り分け", description: "すべてを自動化せず、繰り返し頻度が高い処理を優先しました。" },
      { title: "VBA・Power Automateでの実装", description: "Excel VBAやPower Automateで試し、利用者の動きに合わせて調整しました。" },
      { title: "GASでのWebアプリと定時処理", description: "Google Apps Scriptで、ニュースレターのプレビュー用Webアプリと定時処理を実装しました。" },
    ],
    result: "日々の繰り返し作業を減らし、担当者が確認や判断に時間を使いやすい状態にしました。",
    technologies: ["Excel VBA", "Power Automate", "Google Apps Script", "Excel", "業務フロー整理"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
