import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Landmark,
  MapPin,
  Phone,
  ClipboardCheck,
  Loader2,
  ShieldAlert,
  Square,
  CheckSquare,
} from 'lucide-react';
import { api } from '../services/api';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import type { SchemeRecord } from '../types/apiTypes';
import { getCategoryLabel } from '../data/categories';

export const SchemeDetailPage: React.FC = () => {
  const { idOrSlug } = useParams<{ idOrSlug: string }>();
  const { language } = useApp();
  const { user, savedIds, toggleSavedScheme, checklistMap, toggleChecklistDoc, refreshUserData } = useAuth();
  const navigate = useNavigate();

  const [scheme, setScheme] = useState<SchemeRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingBookmark, setSavingBookmark] = useState(false);

  useEffect(() => {
    if (!idOrSlug) return;
    let active = true;
    setLoading(true);
    setError('');
    api
      .getScheme(idOrSlug)
      .then((res) => {
        if (!active) return;
        setScheme(res.scheme);
        if (user) refreshUserData();
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Scheme not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [idOrSlug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm font-semibold text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-royal-600" /> Loading scheme guidance...
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-extrabold text-navy-900">Scheme Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">{error || 'The requested scheme could not be found.'}</p>
        <Link
          to="/find-schemes"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Scheme Discovery
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.has(scheme.id);
  const isVerified = scheme.verificationStatus === 'verified_source';
  const docs = scheme.requiredDocuments || [];
  const completedDocs = docs.filter(
    (d) => checklistMap[`${scheme.id}::${d.id}`]?.checked
  ).length;

  const handleBookmark = async () => {
    if (!user) {
      navigate('/login', { state: { from: `/schemes/${scheme.slug}` } });
      return;
    }
    setSavingBookmark(true);
    try {
      await toggleSavedScheme(scheme.id);
    } finally {
      setSavingBookmark(false);
    }
  };

  const handleToggleDoc = async (docId: string, currentlyChecked: boolean) => {
    if (!user) {
      navigate('/login', { state: { from: `/schemes/${scheme.slug}` } });
      return;
    }
    await toggleChecklistDoc(scheme.id, docId, !currentlyChecked);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/find-schemes"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Schemes
      </Link>

      {/* Hero Card */}
      <section className="hc-surface rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5" /> Verified Official Source
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                <AlertTriangle className="h-3.5 w-3.5" /> Sample / Unverified Record
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-700">
              {scheme.level === 'STATE' ? (
                <>
                  <MapPin className="h-3.5 w-3.5" /> {scheme.stateName || 'State Scheme'}
                </>
              ) : (
                <>
                  <Landmark className="h-3.5 w-3.5" /> Central Government
                </>
              )}
            </span>
            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
              {getCategoryLabel(scheme.category, language)}
            </span>
          </div>

          <span className="text-xs font-semibold text-slate-500">
            Last verified: {scheme.lastVerifiedAt}
          </span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
          {scheme.title[language] || scheme.title.en}
        </h1>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
          {scheme.administeringAuthority[language] || scheme.administeringAuthority.en} · Code: {scheme.code}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          {scheme.detailedDescription[language] || scheme.detailedDescription.en}
        </p>

        <div className="mt-5 rounded-2xl bg-gradient-to-r from-sky-50 to-purple-50 p-4 ring-1 ring-cyan-200/80">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-900">Key Benefits</p>
          <p className="mt-1 text-sm font-semibold text-navy-900">
            {scheme.benefitSummary[language] || scheme.benefitSummary.en}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={scheme.officialApplyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-extrabold text-white shadow-sm hover:bg-royal-700"
          >
            <span>Open Official Application Portal</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleBookmark}
            disabled={savingBookmark}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 text-sm font-bold transition ${
              isSaved
                ? 'border-purple-300 bg-purple-50 text-purple-800'
                : 'border-slate-300 bg-white text-navy-900 hover:border-purple-300 hover:bg-purple-50/40'
            }`}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            <span>{isSaved ? 'Saved in Dashboard' : 'Save Scheme'}</span>
          </button>
        </div>
      </section>

      {/* Eligibility & Warnings */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-extrabold text-navy-900">
            Eligibility Summary
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            {scheme.ruleSummary[language] || scheme.ruleSummary.en}
          </p>
          <ul className="mt-4 space-y-2 text-xs text-slate-700">
            {scheme.rules.minAge !== undefined && scheme.rules.minAge !== null && (
              <li>• Minimum age: <strong>{scheme.rules.minAge} years</strong></li>
            )}
            {scheme.rules.maxAge !== undefined && scheme.rules.maxAge !== null && (
              <li>• Maximum age: <strong>{scheme.rules.maxAge} years</strong></li>
            )}
            {scheme.rules.maxAnnualIncome !== undefined && scheme.rules.maxAnnualIncome !== null && (
              <li>• Annual family income ceiling: <strong>₹{scheme.rules.maxAnnualIncome.toLocaleString('en-IN')}</strong></li>
            )}
            {(scheme.rules.additionalConditions?.[language] || scheme.rules.additionalConditions?.en || []).map((c, i) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
          <div className="flex items-center gap-2 text-amber-900">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="font-display text-lg font-extrabold">Important Warnings & Contact</h2>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-amber-950">
            {(scheme.importantConditions?.[language] || scheme.importantConditions?.en || []).map((w, i) => (
              <li key={i}>• {w}</li>
            ))}
            <li>• Never share OTPs, banking PINs, or pay unverified intermediaries.</li>
          </ul>
          {scheme.contactInfo?.helpline && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-navy-900 ring-1 ring-amber-200">
              <Phone className="h-3.5 w-3.5 text-cyan-700" />
              <span>Helpline: {scheme.contactInfo.helpline}</span>
            </div>
          )}
        </section>
      </div>

      {/* Document Checklist */}
      <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-cyan-700" />
            <h2 className="font-display text-lg font-extrabold text-navy-900">
              Required Document Checklist
            </h2>
          </div>
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-900">
            {completedDocs} / {docs.length} ready
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {docs.map((doc) => {
            const checked = Boolean(checklistMap[`${scheme.id}::${doc.id}`]?.checked);
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleToggleDoc(doc.id, checked)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  checked
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-slate-200 bg-slate-50/50 hover:border-cyan-300'
                }`}
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <p className={`text-sm font-bold ${checked ? 'text-emerald-900 line-through' : 'text-navy-900'}`}>
                    {doc.name[language] || doc.name.en}
                    {!doc.isMandatory && (
                      <span className="ml-2 text-xs font-semibold text-slate-500">(Optional)</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {doc.description[language] || doc.description.en}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-cyan-800">
                    Where to obtain: {doc.whereToObtain[language] || doc.whereToObtain.en}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {!user && (
          <p className="mt-3 text-xs text-slate-500">
            <Link to="/login" className="font-bold text-purple-700 hover:underline">
              Sign in
            </Link>{' '}
            to save your document checklist progress to your account.
          </p>
        )}
      </section>

      {/* Step-by-Step Application Procedure */}
      <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="font-display text-lg font-extrabold text-navy-900">
          Step-by-Step Application Instructions
        </h2>
        <ol className="mt-4 space-y-3">
          {(scheme.applicationProcedure?.[language] || scheme.applicationProcedure?.en || []).map(
            (step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            )
          )}
        </ol>
        <p className="mt-5 text-xs text-slate-500">
          Official source: {scheme.officialSourceName} ({scheme.officialSourceUrl}). Final eligibility is decided exclusively by the relevant government authority.
        </p>
      </section>
    </div>
  );
};
