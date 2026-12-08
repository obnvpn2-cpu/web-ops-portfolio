import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import { assetPath } from "@/lib/assetPath";

export function CaseStudyCard({ study, compact = false, from }: { study: CaseStudy; compact?: boolean; from?: "partner" }) {
  const href = `/case-studies/${study.slug}/${from ? `?from=${from}` : ""}`;

  if (compact) {
    return (
      <article className="grid gap-4 border-b border-slate-200 py-5 sm:grid-cols-[0.55fr_1fr_auto] sm:items-center sm:gap-7">
        <div>
          <p className="text-[11px] font-bold text-cyan-800">{study.label} ・ {study.period}</p>
          <h4 className="mt-1 text-base font-black text-[#082f49]">{study.title}</h4>
        </div>
        <p className="text-sm leading-7 text-slate-600">{study.summary}</p>
        <Link
          href={href}
          className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-bold text-cyan-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan-700"
        >
          詳しく見る
          <ArrowRight aria-hidden="true" className="motion-arrow" size={15} />
        </Link>
      </article>
    );
  }

  return (
    <article className="group grid min-w-0 gap-5 border border-slate-200 bg-white p-4 sm:grid-cols-[0.64fr_1fr] sm:items-center sm:p-5">
      {study.thumbnail ? (
        <div className="aspect-[8/5] overflow-hidden rounded-sm bg-slate-100">
          <Image
            src={assetPath(study.thumbnail.src)}
            alt={study.thumbnail.alt}
            width={640}
            height={400}
            loading="lazy"
            unoptimized
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="min-w-0">
        <p className="text-[11px] font-bold text-cyan-800">{study.label} ・ {study.period}</p>
        <h4 className="mt-2 text-balance text-lg font-black leading-7 text-[#082f49]">{study.title}</h4>
        <p className="mt-2 line-clamp-3 text-xs leading-6 text-slate-600">{study.summary}</p>
        <Link
          href={href}
          className="mt-3 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-cyan-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan-700"
        >
          詳しく見る
          <ArrowRight aria-hidden="true" className="motion-arrow" size={14} />
        </Link>
      </div>
    </article>
  );
}
