import { Code2, Database, Search, Settings } from "lucide-react";
import { CareerDirection } from "@/components/CareerDirection";
import { CaseStudyList } from "@/components/CaseStudyList";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { PersonalServices } from "@/components/PersonalServices";
import { SiteHeader } from "@/components/SiteHeader";
import { TechExperience } from "@/components/TechExperience";

const capabilities = [
  { icon: Search, title: "調査", detail: "既存仕様・API制限の確認、原因の切り分け" },
  { icon: Code2, title: "実装", detail: "PHP・JavaScriptでの機能追加と改修" },
  { icon: Database, title: "データ連携", detail: "外部APIの取得・JSON生成、管理画面とDB" },
  { icon: Settings, title: "確認・運用", detail: "テスト、ステージング確認、定期処理" },
];

export default function Home() {
  return (
    <div className="min-h-full bg-white text-slate-950">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CaseStudyList />
        <PersonalServices className="border-t" />

        <section id="capabilities" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-7 sm:py-9">
          <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-[0.78fr_repeat(4,1fr)] lg:items-center lg:gap-0">
            <div className="lg:pr-8">
              <h2 className="text-xl font-black text-[#082f49]">できること</h2>
              <p className="mt-2 max-w-sm text-xs leading-6 text-slate-600">
                既存コードの調査から、PHP・JavaScriptでの改修、テストやステージングでの確認まで担当しています。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-4 lg:col-span-4 lg:border-y-0 lg:border-r-0">
              {capabilities.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex min-h-[112px] items-start gap-3 bg-slate-50 p-4 lg:min-h-[92px] lg:border-l lg:border-slate-200">
                  <Icon aria-hidden="true" className="mt-0.5 shrink-0 text-cyan-700" size={25} strokeWidth={1.7} />
                  <div>
                    <h3 className="text-sm font-black text-[#082f49]">{title}</h3>
                    <p className="mt-1 text-[10px] leading-5 text-slate-500">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TechExperience />

        <CareerDirection />
      </main>
      <Footer />
    </div>
  );
}
