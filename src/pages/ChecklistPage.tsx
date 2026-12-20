import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  Square,
  ClipboardCheck,
  Loader2,
  ExternalLink,
  Filter,
} from 'lucide-react';
import { api } from '../services/api';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import type { SchemeRecord } from '../types/apiTypes';

export const ChecklistPage: React.FC = () => {
  const { language } = useApp();
  const { user, savedIds, checklistMap, toggleChecklistDoc } = useAuth();
  const navigate = useNavigate();

  const [schemes, setSchemes] = useState<SchemeRecord[]>([]);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listSchemes()
      .then((res) => {
        const list = res.schemes || [];
        setSchemes(list);
        const firstSaved = list.find((s) => savedIds.has(s.id));
        setSelectedSchemeId((firstSaved || list[0])?.id || '');
      })
      .finally(() => setLoading(false));
  }, [savedIds]);

  const activeScheme = schemes.find((s) => s.id === selectedSchemeId) || schemes[0];
  const docs = activeScheme?.requiredDocuments || [];

  const totalCount = docs.length;
  const completedCount = activeScheme
    ? docs.filter((d) => checklistMap[`${activeScheme.id}::${d.id}`]?.checked).length
    : 0;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredDocs = docs.filter((d) => {
    const done = Boolean(activeScheme && checklistMap[`${activeScheme.id}::${d.id}`]?.checked);
    if (filter === 'pending') return !done;
    if (filter === 'completed') return done;
    return true;
  });

  const handleToggle = async (docId: string, currentlyChecked: boolean) => {
    if (!activeScheme) return;
    if (!user) {
      navigate('/login', { state: { from: '/checklist' } });
      return;
    }
    await toggleChecklistDoc(activeScheme.id, docId, !currentlyChecked);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-royal-600" /> Loading document checklists...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
          Application Readiness
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Document Checklist
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Select a government scheme to view its required documents, mark items as ready, and save progress to your account.
        </p>
      </div>

      {!user && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <Link to="/login" className="font-bold underline">Sign in</Link> or{' '}
          <Link to="/register" className="font-bold underline">create an account</Link> to save your document checklist progress permanently.
        </div>
      )}

      {/* Scheme Selector */}
      <div className="hc-surface rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <label htmlFor="chk-scheme" className="block text-xs font-bold uppercase tracking-wide text-slate-500">
          Choose Scheme
        </label>
        <select
          id="chk-scheme"
          value={activeScheme?.id || ''}
          onChange={(e) => setSelectedSchemeId(e.target.value)}
          className="mt-2 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-4 text-sm font-bold text-navy-900"
        >
          {schemes.map((s) => (
            <option key={s.id} value={s.id}>
              {savedIds.has(s.id) ? '★ ' : ''}
              {s.title[language] || s.title.en} ({s.code})
            </option>
          ))}
        </select>

        {activeScheme && (
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-bold text-navy-900">
                <ClipboardCheck className="h-4 w-4 text-cyan-700" />
                {completedCount} of {totalCount} documents ready ({progressPct}%)
              </span>
              <a
                href={activeScheme.officialApplyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-royal-700 hover:underline"
              >
                Open Official Portal <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              {(['all', 'pending', 'completed'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-3.5 py-1 text-xs font-bold capitalize transition ${
                    filter === tab
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab === 'pending'
                    ? `Incomplete (${totalCount - completedCount})`
                    : tab === 'completed'
                      ? `Completed (${completedCount})`
                      : `All (${totalCount})`}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Checklist Items */}
      <div className="space-y-3">
        {filteredDocs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No documents in this filter view.
          </div>
        ) : (
          filteredDocs.map((doc) => {
            const checked = Boolean(activeScheme && checklistMap[`${activeScheme.id}::${doc.id}`]?.checked);
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleToggle(doc.id, checked)}
                className={`hc-surface flex w-full items-start gap-4 rounded-2xl border p-5 text-left shadow-card transition ${
                  checked
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:border-cyan-300'
                }`}
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                ) : (
                  <Square className="mt-0.5 h-6 w-6 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <p className={`text-base font-bold ${checked ? 'text-emerald-900 line-through' : 'text-navy-900'}`}>
                    {doc.name[language] || doc.name.en}
                    {!doc.isMandatory && (
                      <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                        Optional
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {doc.description[language] || doc.description.en}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-cyan-800">
                    Where to obtain: {doc.whereToObtain[language] || doc.whereToObtain.en}
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
