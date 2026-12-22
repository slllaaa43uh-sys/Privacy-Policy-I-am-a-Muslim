import { ShieldAlert, ChevronLeft, ChevronRight, Trash2, Settings, UserRound } from 'lucide-react';
import { Lang, TranslationSchema } from '../content/translations';

interface InAppGuideProps {
  lang: Lang;
  t: TranslationSchema;
}

export function InAppGuide({ lang, t }: InAppGuideProps) {
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <section id="in-app" className="py-16 sm:py-20 border-t border-[#D9E1DD]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-medium text-[#8A6C12] font-code mb-2">{t.method1.index}</p>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#0B3D29] text-balance ${
              lang === 'ar' ? 'font-display-ar text-3xl sm:text-4xl' : 'font-display-en text-3xl sm:text-4xl'
            }`}
          >
            {t.method1.title}
          </h2>
          <p className="mt-3 text-base text-[#55665E] leading-relaxed">{t.method1.lead}</p>
        </div>

        {/* 4 Illustrated App Screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {t.method1.steps.map((step, idx) => (
            <article
              key={step.number}
              className="flex flex-col bg-[#F7F9F8] border border-[#D9E1DD] rounded-2xl p-5"
            >
              {/* Minimalist App Screen Illustration */}
              <div
                aria-hidden="true"
                className="w-full aspect-[4/4.35] rounded-xl bg-white border border-[#CFD9D4] overflow-hidden flex flex-col mb-5 shadow-[0_6px_18px_-10px_rgba(11,61,41,0.18)]"
              >
                {/* Simulated App Top Bar */}
                <div className="bg-[#0B3D29] text-white px-3.5 py-2.5 flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{step.screenTitle}</div>
                    <div className="text-[10px] text-[#D4AF37] truncate">{step.screenSubtitle}</div>
                  </div>
                  {idx === 0 ? (
                    <Settings className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  ) : idx === 1 || idx === 2 ? (
                    <UserRound className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5 text-[#F2B8BE] shrink-0" />
                  )}
                </div>

                {/* Simulated Screen Body */}
                {step.dialogTitle ? (
                  <div className="flex-1 p-3.5 bg-[#111C17]/8 flex items-center justify-center">
                    <div className="w-full bg-white rounded-lg border border-[#D9E1DD] p-3.5 text-center shadow-sm">
                      <div className="w-8 h-8 rounded-full bg-[#FDF3F4] text-[#A61B2B] flex items-center justify-center mx-auto mb-2">
                        <Trash2 className="w-4 h-4" />
                      </div>
                      <div className="text-[11px] font-bold text-[#111C17] mb-1 leading-snug">
                        {step.dialogTitle}
                      </div>
                      <div className="text-[9.5px] text-[#55665E] leading-relaxed mb-3">
                        {step.dialogBody}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="w-full py-1.5 rounded-md bg-[#A61B2B] text-white text-[10px] font-semibold">
                          {step.dialogConfirm}
                        </div>
                        <div className="w-full py-1 rounded-md border border-[#D9E1DD] text-[#33433C] text-[10px] font-medium">
                          {step.dialogCancel}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 p-3 flex flex-col justify-between gap-1.5">
                    {step.rows.map((row, rowIdx) => {
                      const isActive = row.highlight === 'active';
                      const isDanger = row.highlight === 'danger';
                      return (
                        <div
                          key={rowIdx}
                          className={`px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-[10.5px] border transition-colors ${
                            isDanger
                              ? 'bg-[#A61B2B] text-white border-[#A61B2B] font-semibold'
                              : isActive
                              ? 'bg-[#0B3D29]/8 text-[#0B3D29] border-[#0B3D29]/35 font-semibold'
                              : 'bg-white text-[#33433C] border-[#E5EBE8]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate">{row.label}</div>
                            {row.detail && (
                              <div
                                className={`text-[9px] truncate ${
                                  isDanger
                                    ? 'text-white/85'
                                    : isActive
                                    ? 'text-[#0B3D29]/75'
                                    : 'text-[#55665E]'
                                }`}
                              >
                                {row.detail}
                              </div>
                            )}
                          </div>
                          {isDanger ? (
                            <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Chevron
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-[#0B3D29]' : 'text-[#8FA097]'
                              }`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Step Copy */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-medium text-[#8A6C12] mb-1.5">
                  <span className="font-code">{`${lang === 'ar' ? 'الخطوة' : 'Step'} ${step.number}`}</span>
                </div>
                <h3 className="text-base font-semibold text-[#111C17] mb-1.5">{step.title}</h3>
                <p className="text-sm text-[#55665E] leading-relaxed">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Security Note (hairline bordered, no thick left bar) */}
        <div className="mt-8 p-5 sm:p-6 rounded-xl bg-[#FBF8EE] border border-[#E5D7AA] flex items-start gap-3.5">
          <ShieldAlert className="w-5 h-5 text-[#8A6C12] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-[#111C17] mb-1">
              {t.method1.securityNoteTitle}
            </h3>
            <p className="text-sm text-[#33433C] leading-relaxed">{t.method1.securityNoteBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
