import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Building2 } from 'lucide-react';
import { HERO_IMAGE, PROOF_METRICS, type Language } from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface HeroSectionProps {
  lang: Language;
  t: Translations;
  onPrimaryCta: () => void;
}

export function HeroSection({ lang, t, onPrimaryCta }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="nexus-hero-wash border-b border-slate-200/70 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Balanced 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-blue-700 mb-4">
              {t.hero.kicker}
            </p>
            <h1 className="text-[clamp(2.15rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.03em] text-slate-900">
              {t.hero.headline}
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.68] text-slate-600 max-w-[54ch]">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white nexus-accent-gradient rounded-lg nexus-subtle-fade cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>{t.hero.primaryCta}</span>
                {lang === 'ar' ? (
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 rounded-lg nexus-subtle-fade whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {t.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-9 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>{t.hero.studioCaption}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{t.hero.studioHours}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Nexus Studio architectural workspace in soft morning light"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50 p-8 text-center">
                  <Building2 className="w-10 h-10 text-blue-700/60 mb-3" />
                  <p className="text-sm font-medium text-slate-700">Nexus Studio</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/65 via-slate-950/25 to-transparent flex items-end px-6 py-5">
                <p className="text-xs font-medium text-white/95 tracking-wide">
                  {t.hero.studioCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip directly below the hero split */}
        <div
          id="results"
          className="mt-14 pt-10 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1.5">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-slate-800">{metric.label[lang]}</p>
              <p className="text-xs leading-relaxed text-slate-500">
                {metric.context[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
