import { Globe } from 'lucide-react';
import type { Language } from '../data/studioData';
import type { Translations } from '../lib/i18n';

interface FooterProps {
  lang: Language;
  t: Translations;
  onToggleLanguage: () => void;
  onOpenDrawer: (mode: 'client' | 'admin') => void;
}

export function Footer({
  lang,
  t,
  onToggleLanguage,
  onOpenDrawer,
}: FooterProps) {
  return (
    <footer className="bg-white py-14 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-slate-200/80">
          <div className="max-w-sm">
            <a href="#top" className="text-lg font-bold tracking-tight text-slate-900">
              Nexus Studio
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-slate-500" dir="ltr">
              {t.footer.studioEmail}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="space-y-2.5">
              <a href="#services" className="block text-slate-600 hover:text-slate-900">
                {t.nav.services}
              </a>
              <a href="#results" className="block text-slate-600 hover:text-slate-900">
                {t.nav.results}
              </a>
              <a href="#testimonials" className="block text-slate-600 hover:text-slate-900">
                {t.nav.testimonials}
              </a>
              <a href="#booking" className="block text-slate-600 hover:text-slate-900">
                {t.nav.book}
              </a>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenDrawer('client')}
                className="block text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                {t.footer.myBookings}
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer('admin')}
                className="block text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                {t.footer.adminPortal}
              </button>
              <button
                type="button"
                onClick={onToggleLanguage}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 cursor-pointer pt-1"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.nav.switchLang}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>
          <p className="font-medium text-slate-700" dir={lang === 'ar' ? 'rtl' : 'auto'}>
            {t.footer.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
