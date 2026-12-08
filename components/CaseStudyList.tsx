import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, categories, featuredSlug, type CaseStudy } from "@/data/caseStudies";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ChartbeatFlow } from "@/components/ChartbeatFlow";

export function CaseStudyList() {
  const chartbeat = caseStudies.find((study) => study.slug === featuredSlug);
  if (!chartbeat) throw new Error(`featuredSlug "${featuredSlug}" が data/caseStudies.ts にありません`);

  return (
    <>
      <section id="case-studies" className="scroll-mt-20 bg-[#062d45] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.68fr_1fr] lg:items-center lg:gap-10">
            <div>
              <p className="text-sm font-bold text-cyan-300">注目の開発実績 ・ {chartbeat.period}</p>
              <h2 className="mt-3 text-balance text-3xl font-black leading-tight tracking-[-0.025em] sm:text-4xl">
                記事ランキング機能の内製化
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-200">{chartbeat.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["PHP", "JavaScript", "Chartbeat API", "cron"].map((item) => (
                  <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-cyan-50">
                    {item}
                  </span>
                ))}
              </div>
              <Link
                href={`/case-studies/${chartbeat.slug}`}
                className="mt-7 hidden min-h-11 items-center gap-2 rounded-sm bg-cyan-500 px-5 py-2.5 text-sm font-bold text-[#062d45] transition-colors hover:bg-cyan-300 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white lg:inline-flex"
              >
                詳しく見る
                <ArrowRight aria-hidden="true" className="motion-arrow" size={16} />
              </Link>
            </div>

            <ChartbeatFlow className="rounded-sm border border-white/15 bg-[#041f30]" />

            <dl className="grid gap-6 border-t border-white/20 pt-7 sm:grid-cols-3 lg:col-span-2">
              <CaseFact term="課題" detail="記事ランキングの表示に使っていた外部のランキングサービスの動作が不安定になっていました。" />
              <CaseFact term="対応" detail="API利用制限の調査、PHPでの取得・JSON生成、JavaScriptでの表示、定期更新とログ処理、CORSの原因特定まで担当しました。" />
              <CaseFact term="結果" detail="従来の外部ランキングサービスを自社実装に置き換えて本番公開し、表示速度について社内担当者から好評を得ました。" />
            </dl>

            <Link
              href={`/case-studies/${chartbeat.slug}`}
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm bg-cyan-500 px-5 py-2.5 text-sm font-bold text-[#062d45] transition-colors hover:bg-cyan-300 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white lg:hidden"
            >
              詳しく見る
              <ArrowRight aria-hidden="true" className="motion-arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="other-work-title" className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="other-work-title" className="text-xl font-black text-[#082f49]">その他の実績</h2>
          <CaseStudyGroups studies={caseStudies.filter((study) => study.slug !== featuredSlug)} />
        </div>
      </section>
    </>
  );
}

/** 実績をカテゴリごとに折りたたみなしで並べる。トップと /partner/ で共用。 */
export function CaseStudyGroups({ studies, from }: { studies: CaseStudy[]; from?: "partner" }) {
  return (
    <div className="mt-2">
      {categories.map((category) => {
        const items = studies.filter((study) => study.category === category);
        if (items.length === 0) return null;
        const withImage = items.filter((study) => study.thumbnail);
        const rows = items.filter((study) => !study.thumbnail);

        return (
          <section key={category} className="mt-6 border-t border-slate-300 pt-5">
            <h3 className="text-sm font-black text-cyan-800">{category}</h3>
            {withImage.length > 0 ? (
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                {withImage.map((study) => (
                  <CaseStudyCard key={study.slug} study={study} from={from} />
                ))}
              </div>
            ) : null}
            {rows.length > 0 ? (
              <div className={withImage.length > 0 ? "mt-2" : ""}>
                {rows.map((study) => (
                  <CaseStudyCard key={study.slug} study={study} from={from} compact />
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

function CaseFact({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="text-xs font-black text-cyan-300">{term}</dt>
      <dd className="mt-2 text-xs leading-6 text-slate-200">{detail}</dd>
    </div>
  );
}
