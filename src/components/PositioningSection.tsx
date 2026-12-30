import React from 'react';
import { Check, X, Globe2 } from 'lucide-react';
import {
  AGENCY_PLACEHOLDERS,
  CHANNEL_SCOPE_MATRIX,
  FIT_QUALIFIER,
  isPlaceholder,
} from '../data/agencyData';

interface PositioningSectionProps {
  showScopeMatrix?: boolean;
}

const PositioningSectionInner: React.FC<PositioningSectionProps> = ({
  showScopeMatrix = true,
}) => {
  const hasMarketsServed = !isPlaceholder(AGENCY_PLACEHOLDERS.marketsServed);
  const confirmedScopeRows = CHANNEL_SCOPE_MATRIX.filter(
    (row) => !isPlaceholder(row.status) && !isPlaceholder(row.details)
  );
  const hasNonCoreConfirmed = confirmedScopeRows.some((row) => !row.isCore);

  return (
    <section className="space-y-10" aria-labelledby="positioning-heading">
      <div className="border-b border-[#4A6B8A]/18 pb-5 space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
          Positioning & fit
        </p>
        <h2
          id="positioning-heading"
          className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
        >
          Who this is for — and when we are not the right fit
        </h2>
        <p className="text-sm sm:text-base text-[#283E5E] max-w-2xl">
          Being clear about scope saves both sides time before anyone sends a brief.
        </p>
      </div>

      {/* Who this is for / Not a fit if... */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="surface-card space-y-4">
          <h3 className="font-heading font-bold text-lg text-[#1B2D4F] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#1B2D4F] text-white inline-flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>Who this is for</span>
          </h3>
          <ul className="space-y-3 text-sm text-[#283E5E] leading-relaxed">
            {FIT_QUALIFIER.goodFit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1B2D4F] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F6F0F2] rounded-xl p-7 border border-[#D4A5B0]/55 space-y-4">
          <h3 className="font-heading font-bold text-lg text-[#1B2D4F] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#8B3A4D] text-white inline-flex items-center justify-center shrink-0">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>Not a fit if…</span>
          </h3>
          <ul className="space-y-3 text-sm text-[#283E5E] leading-relaxed">
            {FIT_QUALIFIER.notFit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-[#8B3A4D] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Markets served (hidden while placeholder) */}
      {hasMarketsServed && (
        <div className="bg-white rounded-xl border border-[#4A6B8A]/18 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E8F0F7] flex items-center justify-center text-[#1B2D4F] shrink-0">
              <Globe2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-[#1B2D4F]">
                Markets & geographies served
              </h3>
              <p className="text-sm text-[#283E5E]">
                Primary brand and creator regions:{' '}
                <span className="font-semibold text-[#1B2D4F]">
                  {AGENCY_PLACEHOLDERS.marketsServed}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Channel & Format Scope (only rows without [INSERT]/[CONFIRM] placeholders) */}
      {showScopeMatrix && confirmedScopeRows.length > 0 && (
        <div className="bg-white rounded-xl border border-[#4A6B8A]/18 overflow-hidden">
          <div className="p-6 sm:p-7 border-b border-[#4A6B8A]/15 space-y-1">
            <h3 className="font-heading font-bold text-xl text-[#1B2D4F]">
              {hasNonCoreConfirmed ? 'What is offered — and what is not' : 'Channels we focus on'}
            </h3>
            <p className="text-sm text-[#283E5E]">
              {hasNonCoreConfirmed
                ? 'Explicit status for channels and formats so expectations are clear upfront.'
                : 'Our current campaign focus across social video.'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1B2D4F] text-white font-heading font-semibold text-xs">
                  <th scope="col" className="p-4">Channel or format</th>
                  <th scope="col" className="p-4">Status</th>
                  <th scope="col" className="p-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4A6B8A]/15">
                {confirmedScopeRows.map((row) => (
                  <tr key={row.channel}>
                    <th scope="row" className="p-4 font-semibold text-[#1B2D4F] align-top whitespace-nowrap">
                      {row.channel}
                    </th>
                    <td className="p-4 align-top">
                      <span
                        className={`inline-block text-xs font-semibold px-2.5 py-1 rounded ${
                          row.isCore
                            ? 'bg-[#E8F0F7] text-[#1B2D4F]'
                            : 'bg-[#F6F0F2] text-[#6E2C3B]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4 text-[#283E5E] align-top leading-relaxed">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export const PositioningSection = React.memo(PositioningSectionInner);
