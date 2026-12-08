import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGitHubPages ? "/web-ops-portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  // /partner/ などを partner/index.html として出力し、GitHub Pages で末尾スラッシュ付きURLを解決する
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  // Client Component でも assetPath() が basePath を付けられるよう、ビルド時に埋め込む
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
