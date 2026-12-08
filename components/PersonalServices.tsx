import { ArrowUpRight } from "lucide-react";
import { personalServices, personalServicesNote } from "@/data/personalServices";

/** 個人開発のWebサービス。実務の実績と混同しないよう別セクションにする。トップと /partner/ で共用。
 *  前後のセクションの罫線と重ならないよう、区切り線は呼び出し側で指定する。 */
export function PersonalServices({ className = "" }: { className?: string }) {
  return (
    <section id="personal-projects" className={`scroll-mt-20 border-slate-200 bg-white py-12 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="text-2xl font-black text-[#082f49]">個人開発のWebサービス</h2>
        <p className="mt-2 max-w-3xl text-xs leading-6 text-slate-600">{personalServicesNote}</p>

        <div className="mt-6 grid gap-10 border-t border-slate-300 pt-6 lg:grid-cols-2 lg:gap-16">
          {personalServices.map((service) => (
            <article key={service.name}>
              <h3 className="text-lg font-black text-[#082f49]">{service.name}</h3>
              <a
                href={service.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-cyan-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                {service.url.replace(/^https:\/\/|\/$/g, "")}
                <span className="sr-only">（新しいタブで開きます）</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              <p className="mt-2 text-sm leading-7 text-slate-700">{service.summary}</p>
              <ul className="mt-4 border-t border-slate-200 text-xs leading-6 text-slate-600">
                {service.features.map((feature) => (
                  <li key={feature} className="border-b border-slate-200 py-2.5">{feature}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-6 text-slate-600">{service.role}</p>
              <p className="mt-2 text-[11px] leading-5 text-cyan-800">{service.technologies.join(" / ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
