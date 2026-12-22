import { useEffect, useState } from 'react';
import { Copy, Check, ExternalLink, ArrowDown } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { AppIconUploader } from './components/AppIconUploader';
import { InAppGuide } from './components/InAppGuide';
import { DirectWebDeletion } from './components/DirectWebDeletion';
import { EmailRequestSection } from './components/EmailRequestSection';
import { DataBreakdownTable } from './components/DataBreakdownTable';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Lang, TRANSLATIONS } from './content/translations';
import { APP_CONFIG } from './lib/firebase';

const LANG_STORAGE_KEY = 'ana_muslim_deletion_lang';

function AccountDeletionPortal() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  });
  const [copiedPkg, setCopiedPkg] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang, t.pageTitle]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleCopyPackage = async () => {
    try {
      await navigator.clipboard.writeText(APP_CONFIG.packageName);
      setCopiedPkg(true);
      window.setTimeout(() => setCopiedPkg(false), 2000);
    } catch {
      const el = document.createElement('textarea');
      el.value = APP_CONFIG.packageName;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedPkg(true);
      window.setTimeout(() => setCopiedPkg(false), 2000);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#111C17]">
      <Header lang={lang} t={t} onToggleLang={handleToggleLang} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-10">
              <AppIconUploader t={t} />

              <div className="flex-1 min-w-0">
                {/* Quiet unboxed metadata line */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#55665E] mb-3">
                  <span className="font-semibold text-[#0B3D29]">{t.appNameFull}</span>
                  <span aria-hidden="true" className="text-[#CFD9D4]">
                    ·
                  </span>
                  <span>{t.appNameSecondary}</span>
                  <span aria-hidden="true" className="text-[#CFD9D4]">
                    ·
                  </span>
                  <span>{t.hero.kicker}</span>
                </div>

                {/* Delicate antique gold rule */}
                <div className="h-[2px] w-14 bg-[#D4AF37] mb-5" aria-hidden="true" />

                <h1
                  className={`font-bold text-[#0B3D29] tracking-tight text-balance leading-[1.18] ${
                    lang === 'ar'
                      ? 'font-display-ar text-[clamp(2.15rem,4.5vw,3.5rem)]'
                      : 'font-display-en text-[clamp(2.35rem,4.8vw,3.65rem)]'
                  }`}
                >
                  {t.hero.headline}
                </h1>

                <p className="mt-4 text-base sm:text-[17px] text-[#33433C] leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                {/* Official Package Identifier */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
                  <span className="text-[#55665E]">{t.hero.packageLabel}:</span>
                  <code className="font-code text-xs sm:text-[13px] text-[#111C17] bg-[#F3F6F4] border border-[#D9E1DD] px-2.5 py-1 rounded-md break-all">
                    {APP_CONFIG.packageName}
                  </code>
                  <button
                    type="button"
                    onClick={() => void handleCopyPackage()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] cursor-pointer whitespace-nowrap"
                  >
                    {copiedPkg ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedPkg ? t.hero.copied : t.hero.copyPackage}</span>
                  </button>
                </div>

                {/* Primary & Secondary Navigation Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#web-delete"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0B3D29] text-white rounded-lg hover:bg-[#07291C] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href="#in-app"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#0B3D29] border border-[#0B3D29]/25 rounded-lg hover:bg-[#F3F6F4] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </a>

                  <a
                    href={APP_CONFIG.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#55665E] hover:text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37] transition-colors whitespace-nowrap px-1"
                  >
                    <span>{t.hero.privacyLink}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <InAppGuide lang={lang} t={t} />
        <DirectWebDeletion lang={lang} t={t} />
        <EmailRequestSection lang={lang} t={t} />
        <DataBreakdownTable lang={lang} t={t} />
        <FaqSection lang={lang} t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AccountDeletionPortal />
    </ErrorBoundary>
  );
}
