import { ExternalLink, Mail } from 'lucide-react';
import { APP_CONFIG } from '../lib/firebase';
import { TranslationSchema } from '../content/translations';

interface FooterProps {
  t: TranslationSchema;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B3D29] text-white py-12 border-t border-[#07291C]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div>
            <div className="text-lg font-bold text-white mb-1">{t.footer.officialTitle}</div>
            <div className="text-xs text-[#E5D7AA] font-code">
              {t.footer.packageLabel}: {APP_CONFIG.packageName}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <a
              href={APP_CONFIG.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <span>{t.footer.privacyPolicy}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${APP_CONFIG.supportEmail}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#D4AF37] transition-colors whitespace-nowrap font-code text-xs sm:text-sm"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{APP_CONFIG.supportEmail}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/75">
          <p>
            © <span className="tabular-nums">{year}</span> {t.footer.copyright}
          </p>
          <p className="text-white/65">Google Play Data Safety</p>
        </div>
      </div>
    </footer>
  );
}
