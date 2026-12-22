import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type Language } from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface FaqSectionProps {
  lang: Language;
  t: Translations;
}

export function FaqSection({ lang, t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="py-16 lg:py-20 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-blue-700 mb-3">
              {t.faq.kicker}
            </p>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold tracking-[-0.025em] leading-[1.15] text-slate-900">
              {t.faq.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t.faq.subheading}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    <span className="text-[15px] font-semibold text-slate-900 group-hover:text-blue-700 nexus-subtle-fade">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-[1.7] text-slate-600 max-w-2xl nexus-step-enter">
                      {item.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
