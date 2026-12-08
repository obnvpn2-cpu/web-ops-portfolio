"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeft } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

/** 静的出力のためクエリはクライアントで読む。/partner/ から来た場合は戻り先を partner に切り替える。 */
export function BackLink() {
  const base = useSyncExternalStore(
    () => () => {},
    () => (new URLSearchParams(window.location.search).get("from") === "partner" ? "/partner/" : "/"),
    () => "/",
  );

  return (
    <a
      href={assetPath(`${base}#case-studies`)}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate-700 underline decoration-slate-300 decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-teal-700"
    >
      <ArrowLeft aria-hidden="true" size={16} />
      実績一覧へ戻る
    </a>
  );
}
