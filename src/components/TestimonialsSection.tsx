import { useState } from 'react';
import { TESTIMONIALS, type Language } from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface TestimonialsSectionProps {
  lang: Language;
  t: Translations;
}

export function TestimonialsSection({ lang, t }: TestimonialsSectionProps) {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-700 mb-3">
            {t.testimonials.kicker}
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.025em] leading-[1.15] text-slate-900">
            {t.testimonials.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
            {t.testimonials.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => {
            const avatarBroken = failedAvatars[item.id];
            const initials = item.name.en
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2);

            return (
              <figure
                key={item.id}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-blue-700 tabular-nums">
                    {item.metric[lang]}
                  </p>
                  <blockquote className="mt-4 text-sm sm:text-[15px] leading-[1.68] text-slate-700">
                    “{item.quote[lang]}”
                  </blockquote>
                </div>

                <figcaption className="mt-7 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    {!avatarBroken ? (
                      <img
                        src={item.avatar}
                        alt={item.name[lang]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 text-xs font-semibold text-blue-800">
                        {initials}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {item.name[lang]}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.role[lang]} · {item.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
