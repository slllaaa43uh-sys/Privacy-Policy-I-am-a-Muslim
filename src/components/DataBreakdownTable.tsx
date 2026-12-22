import { Trash2, Smartphone, Shield } from 'lucide-react';
import { Lang, TranslationSchema } from '../content/translations';

interface DataBreakdownTableProps {
  lang: Lang;
  t: TranslationSchema;
}

export function DataBreakdownTable({ lang, t }: DataBreakdownTableProps) {
  const renderKindMeta = (kind: 'deleted' | 'local' | 'retained', label: string) => {
    if (kind === 'deleted') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A61B2B] mt-1">
          <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    if (kind === 'local') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B3D29] mt-1">
          <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6C12] mt-1">
        <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  };

  return (
    <section id="data-policy" className="py-16 sm:py-20 border-t border-[#D9E1DD] bg-[#F7F9F8]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#8A6C12] font-code mb-2">{t.dataTable.index}</p>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#0B3D29] text-balance ${
              lang === 'ar'
                ? 'font-display-ar text-3xl sm:text-4xl'
                : 'font-display-en text-3xl sm:text-4xl'
            }`}
          >
            {t.dataTable.title}
          </h2>
          <p className="mt-3 text-base text-[#55665E] leading-relaxed">{t.dataTable.lead}</p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white border border-[#D9E1DD] rounded-2xl overflow-hidden">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#0B3D29] text-white">
                <th className="py-3.5 px-5 font-semibold text-start w-[24%]">
                  {t.dataTable.headers.category}
                </th>
                <th className="py-3.5 px-5 font-semibold text-start w-[30%]">
                  {t.dataTable.headers.dataItems}
                </th>
                <th className="py-3.5 px-5 font-semibold text-start w-[28%]">
                  {t.dataTable.headers.action}
                </th>
                <th className="py-3.5 px-5 font-semibold text-start w-[18%]">
                  {t.dataTable.headers.retention}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EBE8]">
              {t.dataTable.rows.map((row, idx) => (
                <tr key={idx} className="align-top hover:bg-[#FAFBFB] transition-colors">
                  <td className="py-4 px-5">
                    <div className="font-semibold text-[#111C17]">{row.category}</div>
                    {renderKindMeta(row.statusKind, row.statusTag)}
                  </td>
                  <td className="py-4 px-5 text-[#33433C]">
                    <ul className="space-y-1">
                      {row.items.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-4 px-5 text-[#33433C] leading-relaxed">{row.action}</td>
                  <td className="py-4 px-5 text-[#111C17] font-medium tabular-nums leading-relaxed">
                    {row.retention}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {t.dataTable.rows.map((row, idx) => (
            <article key={idx} className="bg-white border border-[#D9E1DD] rounded-xl p-5">
              <h3 className="text-base font-semibold text-[#111C17]">{row.category}</h3>
              {renderKindMeta(row.statusKind, row.statusTag)}
              <dl className="mt-4 space-y-3 text-sm border-t border-[#E5EBE8] pt-3">
                <div>
                  <dt className="text-xs text-[#55665E] mb-1">{t.dataTable.headers.dataItems}</dt>
                  <dd className="text-[#33433C] space-y-1">
                    {row.items.map((item, i) => (
                      <div key={i}>{item}</div>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#55665E] mb-1">{t.dataTable.headers.action}</dt>
                  <dd className="text-[#33433C] leading-relaxed">{row.action}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#55665E] mb-1">{t.dataTable.headers.retention}</dt>
                  <dd className="text-[#111C17] font-medium tabular-nums">{row.retention}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
