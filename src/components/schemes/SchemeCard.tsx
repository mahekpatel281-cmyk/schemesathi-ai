import React from 'react';
import { CheckCircle2, Clock, HelpCircle, FileText, Eye, ClipboardCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { EvaluatedScheme } from '../../types';

interface SchemeCardProps {
  item: EvaluatedScheme;
  onViewDetails: (item: EvaluatedScheme) => void;
  onOpenChecklist: (schemeId: string) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  item,
  onViewDetails,
  onOpenChecklist,
}) => {
  const { language, t } = useApp();
  const { scheme, status, matchScore } = item;

  const statusConfig = {
    potentially_eligible: {
      label: t.results.statusEligible,
      badgeClass: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
      barClass: 'bg-emerald-600',
      Icon: CheckCircle2,
    },
    partial_match: {
      label: t.results.statusPartial,
      badgeClass: 'bg-saffron-50 text-saffron-700 ring-saffron-200',
      barClass: 'bg-saffron-500',
      Icon: Clock,
    },
    needs_verification: {
      label: t.results.statusVerify,
      badgeClass: 'bg-slate-100 text-slate-700 ring-slate-200',
      barClass: 'bg-slate-400',
      Icon: HelpCircle,
    },
  }[status];

  const StatusIcon = statusConfig.Icon;

  return (
    <article className="hc-surface flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover">
      <div>
        {/* Badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-800 ring-1 ring-navy-200">
            {t.results.sampleBadge} • {scheme.code}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${statusConfig.badgeClass}`}
          >
            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{statusConfig.label}</span>
          </span>
        </div>

        {/* Title & Level */}
        <h2 className="mt-4 font-display text-lg font-extrabold leading-snug text-navy-900">
          {scheme.title[language]}
        </h2>
        <p className="mt-1 text-xs font-semibold text-royal-700">
          {scheme.administeringLevel[language]}
        </p>

        {/* Description */}
        <p className="hc-muted mt-3 text-sm leading-relaxed text-slate-600">
          {scheme.shortDescription[language]}
        </p>

        {/* Match Progress */}
        <div className="mt-4 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Rule-Engine Match Score</span>
            <span>{matchScore}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all ${statusConfig.barClass}`}
              style={{ width: `${matchScore}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">{scheme.ruleSummary[language]}</p>
        </div>

        {/* Required Documents Preview */}
        <div className="mt-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FileText className="h-3.5 w-3.5 text-royal-600" aria-hidden="true" />
            <span>
              {t.results.requiredDocsLabel} ({scheme.requiredDocuments.length})
            </span>
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {scheme.requiredDocuments.slice(0, 3).map((doc) => (
              <span
                key={doc.id}
                className="rounded-lg bg-royal-50 px-2.5 py-1 text-xs font-medium text-royal-800"
              >
                {doc.name[language]}
              </span>
            ))}
            {scheme.requiredDocuments.length > 3 && (
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                +{scheme.requiredDocuments.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>{t.results.viewDetailsBtn}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenChecklist(scheme.id)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
        >
          <ClipboardCheck className="h-4 w-4 text-royal-600" aria-hidden="true" />
          <span>{t.results.openChecklistBtn}</span>
        </button>
      </div>
    </article>
  );
};
