import { PROCESS_STEPS, type Language } from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface ProcessSectionProps {
  lang: Language;
  t: Translations;
}

export function ProcessSection({ lang, t }: ProcessSectionProps) {
  return (
    <section
      id="process"
      className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-blue-700 mb-3">
              {t.process.kicker}
            </p>
            <h2 className="text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold tracking-[-0.025em] leading-[1.15] text-slate-900">
              {t.process.heading}
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            {t.process.subheading}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-200/90">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <span className="font-mono font-medium tabular-nums text-blue-700">
                  {step.number}.
                </span>
                <span aria-hidden="true">·</span>
                <span>{step.duration[lang]}</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                {step.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {step.description[lang]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
