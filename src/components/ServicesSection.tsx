import { useState } from 'react';
import { ArrowRight, ArrowLeft, Layers } from 'lucide-react';
import {
  SERVICES,
  formatPrice,
  type Language,
  type ServiceId,
  type ServicePackage,
} from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface ServicesSectionProps {
  lang: Language;
  t: Translations;
  selectedServiceId: ServiceId | null;
  onSelectService: (service: ServicePackage) => void;
}

export function ServicesSection({
  lang,
  t,
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="py-20 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-700 mb-3">
            {t.services.kicker}
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-bold tracking-[-0.025em] leading-[1.15] text-slate-900">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
            {t.services.subheading}
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICES.map((service, index) => {
            const isSelected = selectedServiceId === service.id;
            const isWide = index === 1 || index === 2;
            const colClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
            const hasImage = Boolean(service.image && !failedImages[service.id]);

            return (
              <article
                key={service.id}
                className={`${colClass} flex flex-col justify-between rounded-2xl border nexus-subtle-fade overflow-hidden ${
                  isSelected
                    ? 'border-blue-600 bg-gradient-to-b from-blue-50/45 to-white'
                    : 'border-slate-200 nexus-soft-card hover:border-slate-300'
                }`}
              >
                <div>
                  {service.image && (
                    <div className="h-52 sm:h-56 w-full overflow-hidden bg-slate-100 border-b border-slate-200/70">
                      {hasImage ? (
                        <img
                          src={service.image}
                          alt={service.name[lang]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50">
                          <Layers className="w-8 h-8 text-blue-700/50" />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="font-mono tabular-nums text-slate-400">
                          {service.number}.
                        </span>
                        <span>{service.subtitle[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {service.durationMinutes} {t.services.minutesUnit}
                        </span>
                      </div>
                      {isSelected && (
                        <span className="text-xs font-semibold text-blue-700">
                          {t.services.selectedBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
                      {service.name[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description[lang]}
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs font-medium text-slate-500 mb-3">
                        {t.services.includedLabel}
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {service.deliverables[lang].map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 w-1 h-1 rounded-full bg-blue-600 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-7 sm:px-8 py-5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-bold text-slate-900 tabular-nums">
                      {formatPrice(service.priceUsd, lang)}
                    </p>
                    <p className="text-xs text-slate-500">{service.cadence[lang]}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg nexus-subtle-fade whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'text-white nexus-accent-gradient'
                        : 'text-slate-900 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{t.services.selectPackageCta}</span>
                    <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
