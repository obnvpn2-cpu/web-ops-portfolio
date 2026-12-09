import { SkillMatrix } from "@/components/SkillMatrix";
import { currentWork, profile } from "@/data/profile";

/** 使用技術と現在の実務。トップと /partner/ で共用。 */
export function TechExperience() {
  return (
    <section id="tech-stack" className="scroll-mt-20 bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#082f49]">使用技術・ツール</h2>
            <p className="mt-2 text-xs leading-6 text-slate-600">実務と個人開発の区分を併記しています。</p>
          </div>
          <SkillMatrix />
        </div>

        <div id="current-work" className="scroll-mt-20">
          <h2 className="text-2xl font-black text-[#082f49]">経歴と現在の実務</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{profile.career}</p>
          <p className="mt-2 text-sm leading-7 text-slate-600">{profile.currentPosition}</p>
          <div className="mt-6 border-t border-slate-200">
            {currentWork.map((item) => (
              <article key={item.title} className="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-[0.38fr_1fr] sm:gap-5">
                <div>
                  <h3 className="text-sm font-black text-[#082f49]">{item.title}</h3>
                  <p className="mt-1 text-[10px] leading-5 text-cyan-800">{item.technologies}</p>
                </div>
                <p className="text-xs leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
