export type PersonalService = {
  name: string;
  url: string;
  summary: string;
  features: string[];
  role: string;
  technologies: string[];
};

export const personalServicesNote =
  "仕事とは別に、個人で企画・運営しているWebサービスです。開発にはClaude CodeなどのAIコーディングツールを活用しています。";

export const personalServices: PersonalService[] = [
  {
    name: "ポケドク",
    url: "https://pokedoctor.jp/",
    summary: "ゲーム「ポケモンチャンピオンズ」の対戦パーティを診断し、パーティ構築を支援するWebサービスです。",
    features: [
      "6匹のパーティについて、タイプ相性・役割のバランス・主要な相手との対面をルールベースで診断",
      "候補とその理由を示しながらパーティを組み立てる構築支援。理由の文章はビルド前に生成AIで作成し、タイプ相性などの事実はルールで計算した値に限定",
      "Google・Discordでのログインと、手持ちのポケモンやパーティの保存",
      "シーズン切り替え時のデータ更新をGitHub Actionsで自動化",
    ],
    role: "企画、ルールベースの分析と構築支援機能の開発、公開後の改善と運営を行っています。",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Auth0",
      "Gemini API",
      "Vitest",
      "Playwright",
      "GitHub Actions",
    ],
  },
  {
    name: "UmaBuild",
    url: "https://umabuild.jp/",
    summary: "利用者が選んだ項目で競馬の予測モデルを学習させ、過去のレースで検証できるWebサービスです。",
    features: [
      "使う項目を選ぶと、LightGBMの予測モデルをサーバー側で学習",
      "時系列に沿ったバックテストで、回収率・的中率・項目ごとの重要度を表示",
      "学習したモデルによる、開催前のレースの予測",
      "会員登録（メール・Google）と、PayPalの定期購入による有料プラン",
      "レースデータをGitHub Actionsで毎週自動更新",
    ],
    role: "企画・開発と、公開後の改善・運営を行っています。",
    technologies: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "LightGBM",
      "Supabase Auth",
      "PayPal",
      "Google Cloud Run",
      "Cloudflare Workers",
      "Cloudflare R2",
      "GitHub Actions",
    ],
  },
];
