import type { Metadata } from "next";
import { CaseStudyGroups } from "@/components/CaseStudyList";
import { Footer } from "@/components/Footer";
import { PersonalServices } from "@/components/PersonalServices";
import { SiteHeader } from "@/components/SiteHeader";
import { TechExperience } from "@/components/TechExperience";
import { caseStudies } from "@/data/caseStudies";
import { partnerNavigation } from "@/data/navigation";
import { partner } from "@/data/profile";

const base = "/partner/";

const title = `${partner.title} | Web Engineer Portfolio`;

export const metadata: Metadata = {
  title,
  description: partner.intro,
  openGraph: { title, description: partner.intro, url: base, type: "website", locale: "ja_JP" },
  twitter: { card: "summary_large_image", title, description: partner.intro },
};

export default function PartnerPage() {
  return (
    <div className="min-h-full bg-white text-slate-950">
      <SiteHeader base={base} navigation={partnerNavigation} />
      <main id="main-content" tabIndex={-1}>
        <section id="top" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <h1 className="max-w-3xl text-balance text-[clamp(2rem,2.8vw,2.75rem)] font-black leading-[1.2] tracking-[-0.03em] text-[#082f49]">
              {partner.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-8 text-slate-600 sm:text-base">{partner.intro}</p>

            <div className="mt-10 grid gap-10 border-t border-slate-300 pt-8 lg:grid-cols-2 lg:gap-16">
              <div id="services" className="scroll-mt-24">
                <h2 className="text-xl font-black text-[#082f49]">対応可能な業務</h2>
                <ul className="mt-4 border-t border-slate-200 text-sm leading-7 text-slate-700">
                  {partner.services.map((item) => (
                    <li key={item} className="border-b border-slate-200 py-3">{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-6 text-slate-600">{partner.servicesNote}</p>
              </div>

              <div id="conditions" className="scroll-mt-24">
                <h2 className="text-xl font-black text-[#082f49]">稼働条件</h2>
                <ul className="mt-4 border-t border-slate-200 text-sm leading-7 text-slate-700">
                  {partner.conditions.map((item) => (
                    <li key={item} className="border-b border-slate-200 py-3">{item}</li>
                  ))}
                </ul>

                <h2 id="process" className="mt-10 scroll-mt-24 text-xl font-black text-[#082f49]">案件の進め方</h2>
                <p className="mt-4 text-sm leading-7 text-slate-700">{partner.process}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="case-studies" className="scroll-mt-20 border-b border-slate-200 bg-slate-50 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-2xl font-black text-[#082f49]">関連する制作・開発実績</h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">
              社内案件は、公開できる担当範囲と技術構成のみ掲載しています。各実績の詳細ページで、担当範囲と公開状況を確認できます。
            </p>
            <CaseStudyGroups studies={caseStudies} from="partner" />
          </div>
        </section>

        <PersonalServices className="border-b" />

        <TechExperience />
      </main>
      <Footer base={base} navigation={partnerNavigation} />
    </div>
  );
}
