import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Lang, TranslationSchema } from '../content/translations';

interface FaqSectionProps {
  lang: Lang;
  t: TranslationSchema;
}

export function FaqSection({ lang, t }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 border-t border-[#D9E1DD]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#8A6C12] font-code mb-2">{t.faq.index}</p>
            <h2
              className={`text-2xl sm:text-3xl font-bold text-[#0B3D29] text-balance ${
                lang === 'ar'
                  ? 'font-display-ar text-3xl sm:text-4xl'
                  : 'font-display-en text-3xl sm:text-4xl'
              }`}
            >
              {t.faq.title}
            </h2>
            <p className="mt-3 text-base text-[#55665E] leading-relaxed">{t.faq.lead}</p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#D9E1DD] border-y border-[#D9E1DD]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#111C17] group-hover:text-[#0B3D29] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B3D29] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm sm:text-base text-[#55665E] leading-relaxed max-w-2xl">
                      {item.answer}
                    </div>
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
