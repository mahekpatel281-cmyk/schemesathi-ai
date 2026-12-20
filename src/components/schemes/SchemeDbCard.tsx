import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Landmark,
  MapPin,
} from 'lucide-react';
import type { Lang, SchemeRecord } from '../../types/apiTypes';
import { getCategoryLabel } from '../../data/categories';
import { useAuth } from '../../context/AuthContext';

interface SchemeDbCardProps {
  scheme: SchemeRecord;
  lang: Lang;
  onAuthRequired?: () => void;
  compact?: boolean;
}

export const SchemeDbCard: React.FC<SchemeDbCardProps> = ({
  scheme,
  lang,
  onAuthRequired,
  compact = false,
}) => {
  const { user, savedIds, toggleSavedScheme } = useAuth();
  const [saving, setSaving] = useState(false);

  const isSaved = savedIds.has(scheme.id);
  const isVerified = scheme.verificationStatus === 'verified_source';

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      onAuthRequired?.();
      return;
    }
    setSaving(true);
    try {
      await toggleSavedScheme(scheme.id);
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="hc-surface group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-card-hover">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'hi' ? 'सत्यापित स्रोत' : lang === 'mr' ? 'पडताळलेले स्रोत' : 'Verified Source'}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'hi' ? 'नमूना रिकॉर्ड' : lang === 'mr' ? 'नमुना नोंद' : 'Sample / Unverified'}
              </span>
            )}

            <span className="inline-flex items-center gap-1 rounded-full bg-royal-50 px-2.5 py-0.5 text-[11px] font-semibold text-royal-700">
              {scheme.level === 'STATE' ? (
                <>
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {scheme.stateName || 'State'}
                </>
              ) : (
                <>
                  <Landmark className="h-3 w-3" aria-hidden="true" />
                  {lang === 'hi' ? 'केंद्र सरकार' : lang === 'mr' ? 'केंद्र शासन' : 'Central'}
                </>
              )}
            </span>

            <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700">
              {getCategoryLabel(scheme.category, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBookmark}
            disabled={saving}
            aria-label={isSaved ? 'Remove from saved schemes' : 'Save scheme'}
            title={user ? (isSaved ? 'Remove bookmark' : 'Bookmark scheme') : 'Sign in to save schemes'}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
              isSaved
                ? 'border-purple-300 bg-purple-50 text-purple-700'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-purple-300 hover:text-purple-700'
            }`}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </button>
        </div>

        <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-navy-900 group-hover:text-royal-700">
          <Link to={`/schemes/${scheme.slug}`} className="focus:underline">
            {scheme.title[lang] || scheme.title.en}
          </Link>
        </h3>

        <p className="hc-muted mt-2 text-sm leading-relaxed text-slate-600">
          {scheme.shortDescription[lang] || scheme.shortDescription.en}
        </p>

        {!compact && (
          <div className="mt-3 rounded-xl bg-sky-50/80 px-3.5 py-2.5 ring-1 ring-sky-100">
            <p className="text-[11px] font-bold uppercase tracking-wide text-cyan-800">
              {lang === 'hi' ? 'प्रमुख लाभ' : lang === 'mr' ? 'प्रमुख लाभ' : 'Key Benefit'}
            </p>
            <p className="mt-0.5 text-xs font-medium leading-relaxed text-navy-900">
              {scheme.benefitSummary[lang] || scheme.benefitSummary.en}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <Link
          to={`/schemes/${scheme.slug}`}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-royal-700"
        >
          <span>{lang === 'hi' ? 'विवरण देखें' : lang === 'mr' ? 'तपशील पहा' : 'View Details'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <a
          href={scheme.officialApplyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:border-cyan-400 hover:bg-cyan-50"
        >
          <span>{lang === 'hi' ? 'आधिकारिक पोर्टल' : lang === 'mr' ? 'अधिकृत पोर्टल' : 'Official Portal'}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
