import { Globe } from 'lucide-react';
import { Lang, TranslationSchema } from '../content/translations';

interface HeaderProps {
  lang: Lang;
  t: TranslationSchema;
  onToggleLang: () => void;
}

export function Header({ lang, t, onToggleLang }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-[60px] bg-white/95 backdrop-blur-sm border-b border-[#D9E1DD]">
      <div className="max-w-[1120px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className={`text-lg sm:text-xl font-bold text-[#0B3D29] whitespace-nowrap shrink-0 tracking-tight ${
            lang === 'ar' ? 'font-display-ar' : 'font-display-en text-2xl'
          }`}
        >
          {t.brandShort}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#33433C]"
        >
          <a
            href="#in-app"
            className="hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.inApp}
          </a>
          <a
            href="#web-delete"
            className="hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.webDelete}
          </a>
          <a
            href="#email-request"
            className="hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.emailRequest}
          </a>
          <a
            href="#data-policy"
            className="hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.dataPolicy}
          </a>
          <a
            href="#faq"
            className="hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.faq}
          </a>
        </nav>

        {/* Zone 3: Single primary action (Language switcher) */}
        <button
          type="button"
          onClick={onToggleLang}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B3D29] border border-[#0B3D29]/25 bg-[#F3F6F4] hover:bg-[#0B3D29] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          aria-label={lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
        >
          <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.switchLangLabel}</span>
        </button>
      </div>
    </header>
  );
}
