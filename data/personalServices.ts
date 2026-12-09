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
    summary: "ポケモンチャンピオンズの対戦パーティ診断・構築支援サービスです。",
    features: [
      "タイプ相性、役割のバランス、対面相性の分析",
      "パーティ構築時の候補提案と理由の表示",
      "ルールベースの分析と生成AIによる説明文の補助",
      "Google・Discordでのログイン、ポケモンやパーティの保存",
      "対戦環境の変化に合わせたデータ更新・運用",
    ],
    role: "企画・開発、公開後の機能改善と運営を行っています。",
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
    summary: "予測に使用する項目を選択し、競馬の予測モデルを作成・検証できるWebサービスです。",
    features: [
      "LightGBMによる予測モデルの学習",
      "時系列データを用いたバックテスト",
      "回収率・的中率・特徴量重要度の表示",
      "学習済みモデルによる開催前のレース予測",
      "メール・Googleによる会員認証",
      "PayPalの定期購入による有料プラン",
    ],
    role: "企画・開発、公開後の機能改善と運営を行っています。",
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
