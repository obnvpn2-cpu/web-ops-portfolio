const steps = [
  { tech: "Chartbeat API", detail: "記事ランキングのデータ取得元" },
  { tech: "PHP + cron", detail: "10分ごとにAPIからデータを取得し、表示用のJSONを生成" },
  { tech: "JSON", detail: "取得に失敗したときは、前回生成したデータをそのまま使う" },
  { tech: "JavaScript", detail: "JSONを読み込み、記事ランキングを表示" },
];

export function ChartbeatFlow({ className = "" }: { className?: string }) {
  return (
    <figure className={`p-5 text-white sm:p-6 ${className}`}>
      <figcaption className="text-xs font-black text-cyan-300">記事ランキング機能の処理の流れ</figcaption>
      <ol className="mt-4">
        {steps.map((step) => (
          <li
            key={step.tech}
            className="relative grid gap-1 border-l border-cyan-400/40 pb-5 pl-5 last:border-transparent last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
          >
            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-[9px] bg-cyan-400" />
            <span className="text-sm font-black">{step.tech}</span>
            <span className="text-xs leading-6 text-slate-200">{step.detail}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-white/15 pt-4 text-[11px] leading-5 text-slate-300">
        定期実行のログを保存し、古いログは定期的に削除しています。
      </p>
    </figure>
  );
}
