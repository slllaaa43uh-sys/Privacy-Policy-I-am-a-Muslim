import { FormEvent, useMemo, useState } from 'react';
import { Mail, Copy, Check, Clock, FileText } from 'lucide-react';
import { APP_CONFIG } from '../lib/firebase';
import { Lang, TranslationSchema } from '../content/translations';

interface EmailRequestSectionProps {
  lang: Lang;
  t: TranslationSchema;
}

export function EmailRequestSection({ lang, t }: EmailRequestSectionProps) {
  const [accountEmail, setAccountEmail] = useState('');
  const [note, setNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const formattedBody = useMemo(() => {
    const cleanEmail = accountEmail.trim() || (lang === 'ar' ? '[أدخل بريدك الإلكتروني]' : '[Your registered email]');
    const cleanNote = note.trim() || t.method3.mailBodyNoNote;
    return [
      t.method3.mailBodyPrefix,
      '',
      `${t.method3.mailBodyPackage}: ${APP_CONFIG.packageName}`,
      `${t.method3.mailBodyAccountEmail}: ${cleanEmail}`,
      `${t.method3.mailBodyNote}: ${cleanNote}`,
      '',
      t.method3.mailBodyFooter,
    ].join('\n');
  }, [accountEmail, note, lang, t]);

  const mailtoHref = useMemo(() => {
    const params = new URLSearchParams({
      subject: t.method3.mailSubject,
      body: formattedBody,
    });
    return `mailto:${APP_CONFIG.supportEmail}?${params.toString().replace(/\+/g, '%20')}`;
  }, [formattedBody, t.method3.mailSubject]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = accountEmail.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setEmailError(t.method3.emailRequiredError);
      return;
    }
    setEmailError(null);
    // Use anchor click rather than window.open for sandbox safety
    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const copyText = async (value: string, target: 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      if (target === 'email') {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2200);
      } else {
        setCopiedMessage(true);
        window.setTimeout(() => setCopiedMessage(false), 2200);
      }
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      if (target === 'email') {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2200);
      } else {
        setCopiedMessage(true);
        window.setTimeout(() => setCopiedMessage(false), 2200);
      }
    }
  };

  return (
    <section id="email-request" className="py-16 sm:py-20 border-t border-[#D9E1DD]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Explanatory Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8A6C12] font-code mb-2">{t.method3.index}</p>
            <h2
              className={`text-2xl sm:text-3xl font-bold text-[#0B3D29] text-balance ${
                lang === 'ar'
                  ? 'font-display-ar text-3xl sm:text-4xl'
                  : 'font-display-en text-3xl sm:text-4xl'
              }`}
            >
              {t.method3.title}
            </h2>
            <p className="mt-3 text-base text-[#55665E] leading-relaxed">{t.method3.lead}</p>

            {/* Official Email Address Display */}
            <div className="mt-7 pt-6 border-t border-[#D9E1DD]">
              <div className="text-xs text-[#55665E] mb-1.5">{t.method3.directEmailLabel}</div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${APP_CONFIG.supportEmail}`}
                  className="font-code text-base font-medium text-[#0B3D29] hover:underline underline-offset-4 decoration-[#D4AF37]"
                >
                  {APP_CONFIG.supportEmail}
                </a>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => void copyText(APP_CONFIG.supportEmail, 'email')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0B3D29] bg-[#F3F6F4] border border-[#D9E1DD] hover:border-[#0B3D29]/40 rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#0B3D29]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? t.method3.copyEmailDone : t.method3.copyEmailBtn}</span>
                </button>
              </div>
            </div>

            {/* 7-Day SLA Notice */}
            <div className="mt-6 p-4 rounded-xl bg-[#F3F6F4] border border-[#D9E1DD] flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#0B3D29] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#111C17] mb-0.5">{t.method3.slaTitle}</h3>
                <p className="text-sm text-[#33433C] leading-relaxed">{t.method3.slaBody}</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#D9E1DD] rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div>
              <label
                htmlFor="registered-email"
                className="block text-sm font-semibold text-[#111C17] mb-2"
              >
                {t.method3.emailLabel}
              </label>
              <input
                id="registered-email"
                type="email"
                required
                dir="ltr"
                value={accountEmail}
                onChange={(e) => {
                  setAccountEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder={t.method3.emailPlaceholder}
                className={`w-full px-4 py-3 text-sm bg-white border rounded-lg text-[#111C17] placeholder:text-[#7B8B83] transition-colors ${
                  emailError ? 'border-[#A61B2B]' : 'border-[#CFD9D4] focus:border-[#0B3D29]'
                }`}
              />
              {emailError && (
                <p className="mt-1.5 text-xs text-[#A61B2B]" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="deletion-note"
                className="block text-sm font-semibold text-[#111C17] mb-2"
              >
                {t.method3.noteLabel}
              </label>
              <textarea
                id="deletion-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.method3.notePlaceholder}
                className="w-full px-4 py-3 text-sm bg-white border border-[#CFD9D4] rounded-lg text-[#111C17] placeholder:text-[#7B8B83] focus:border-[#0B3D29] transition-colors resize-y"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0B3D29] text-white rounded-lg hover:bg-[#07291C] transition-colors cursor-pointer min-h-[44px]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.method3.sendBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => void copyText(formattedBody, 'message')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#33433C] border border-[#D9E1DD] rounded-lg hover:bg-[#F3F6F4] transition-colors cursor-pointer min-h-[44px]"
              >
                {copiedMessage ? (
                  <Check className="w-4 h-4 text-[#0B3D29]" aria-hidden="true" />
                ) : (
                  <FileText className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copiedMessage ? t.method3.copyMessageDone : t.method3.copyMessageBtn}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
