import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ShieldAlert,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { EvaluatedScheme } from '../../types';

interface SchemeDetailModalProps {
  evaluated: EvaluatedScheme | null;
  onClose: () => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({ evaluated, onClose }) => {
  const { language, t } = useApp();

  useEffect(() => {
    if (!evaluated) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [evaluated, onClose]);

  if (!evaluated) return null;

  const { scheme, checks, matchScore } = evaluated;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold text-saffron-700">
              {t.results.sampleBadge} • {scheme.code}
            </span>
            <h2
              id="scheme-modal-title"
              className="mt-3 font-display text-2xl font-extrabold text-navy-900"
            >
              {scheme.title[language]}
            </h2>
            <p className="mt-1 text-sm font-semibold text-royal-700">
              {scheme.administeringLevel[language]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.results.closeBtn}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-navy-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          {scheme.shortDescription[language]}
        </p>

        {/* Illustrative Benefit */}
        <div className="mt-5 rounded-2xl bg-royal-50 p-4 ring-1 ring-royal-200">
          <h3 className="text-xs font-bold uppercase tracking-wider text-royal-800">
            {t.results.modalBenefitTitle}
          </h3>
          <p className="mt-1 text-sm font-medium text-navy-900">
            {scheme.benefitSummary[language]}
          </p>
        </div>

        {/* Rule Breakdown */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-navy-900">
              {t.results.modalEligibilityTitle}
            </h3>
            <span className="rounded-lg bg-navy-900 px-2.5 py-1 text-xs font-bold text-white">
              {matchScore}% match
            </span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {checks.map((check, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
              >
                {check.passed === true && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {check.passed === false && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                {check.passed === null && (
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
                )}
                <div>
                  <p className="text-sm font-bold text-navy-900">{check.criterion[language]}</p>
                  <p className="text-xs text-slate-600">{check.reason[language]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents */}
        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-900">
            <FileCheck2 className="h-5 w-5 text-royal-600" aria-hidden="true" />
            <span>{t.results.modalDocsTitle}</span>
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {scheme.requiredDocuments.map((doc) => (
              <li
                key={doc.id}
                className="rounded-xl border border-slate-200 bg-white p-3 text-xs"
              >
                <p className="font-bold text-navy-900">{doc.name[language]}</p>
                <p className="mt-0.5 text-slate-500">{doc.whereToObtain[language]}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Prototype Verification Reminder */}
        <div className="mt-6 rounded-2xl border border-saffron-200 bg-saffron-50 p-4">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-saffron-700" aria-hidden="true" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-saffron-800">
                {t.results.modalDisclaimerTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {scheme.officialReferenceNote[language]}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
          <Link
            to={`/checklist?scheme=${scheme.id}`}
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-royal-700"
          >
            <span>{t.results.openChecklistBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/guide"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy-200 bg-navy-50 px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-navy-100"
          >
            <span>{t.nav.guide}</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            {t.results.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
