import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Sparkles,
  Loader2,
  ExternalLink,
  ArrowRight,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { EligibilityResultItem } from '../types/apiTypes';
import { INDIAN_STATES_AND_DISTRICTS } from '../data/indianStates';
import { BENEFICIARY_OPTIONS, OCCUPATION_OPTIONS } from '../data/categories';

export const ResultsPage: React.FC = () => {
  const { language } = useApp();
  const { profile } = useAuth();

  const [age, setAge] = useState(profile?.age !== null && profile?.age !== undefined ? String(profile.age) : '');
  const [gender, setGender] = useState(profile?.gender || '');
  const [state, setState] = useState(profile?.state || '');
  const [annualIncome, setAnnualIncome] = useState(
    profile?.annualIncome !== null && profile?.annualIncome !== undefined ? String(profile.annualIncome) : ''
  );
  const [occupation, setOccupation] = useState(profile?.occupation || '');
  const [disabilityStatus, setDisabilityStatus] = useState(profile?.disabilityStatus || 'none');
  const [disabilityPercentage, setDisabilityPercentage] = useState(
    profile?.disabilityPercentage !== null && profile?.disabilityPercentage !== undefined
      ? String(profile.disabilityPercentage)
      : ''
  );
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  const [results, setResults] = useState<EligibilityResultItem[]>([]);
  const [summary, setSummary] = useState({
    total: 0,
    likelyEligible: 0,
    additionalVerification: 0,
    likelyNotEligible: 0,
  });
  const [filterTab, setFilterTab] = useState<'all' | 'likely_eligible' | 'additional_verification_required' | 'likely_not_eligible'>('all');
  const [loading, setLoading] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      if (!age && profile.age !== null && profile.age !== undefined) setAge(String(profile.age));
      if (!gender && profile.gender) setGender(profile.gender);
      if (!state && profile.state) setState(profile.state);
      if (!annualIncome && profile.annualIncome !== null && profile.annualIncome !== undefined)
        setAnnualIncome(String(profile.annualIncome));
      if (!occupation && profile.occupation) setOccupation(profile.occupation);
      if (profile.disabilityStatus && profile.disabilityStatus !== 'none')
        setDisabilityStatus(profile.disabilityStatus);
    }
  }, [profile]);

  const toggleGroup = (id: string) => {
    setSelectedGroups((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const runCheck = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.checkEligibility({
        profile: {
          age: age ? Number(age) : null,
          gender: gender || null,
          state: state || null,
          annualIncome: annualIncome ? Number(annualIncome) : null,
          occupation: occupation || null,
          disabilityStatus,
          disabilityPercentage:
            disabilityStatus !== 'none' && disabilityPercentage ? Number(disabilityPercentage) : null,
        },
        beneficiaryGroups: selectedGroups,
      });
      setResults(res.results);
      setSummary(res.summary);
      setHasChecked(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to evaluate eligibility.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCheck();
  }, []);

  const visibleResults =
    filterTab === 'all' ? results : results.filter((r) => r.status === filterTab);

  const badgeForStatus = (status: EligibilityResultItem['status']) => {
    if (status === 'likely_eligible') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-3.5 w-3.5" /> Likely eligible
        </span>
      );
    }
    if (status === 'additional_verification_required') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-800 ring-1 ring-amber-200">
          <AlertCircle className="h-3.5 w-3.5" /> Additional verification required
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600 ring-1 ring-slate-200">
        <XCircle className="h-3.5 w-3.5" /> Likely not eligible
      </span>
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
          Core Feature
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          AI Eligibility Checker
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Compare your profile against stored scheme rules and see transparent match reasons, missing details, and required documents.
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-cyan-200 bg-sky-50 px-4 py-3 text-xs font-medium text-cyan-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
        <span>
          <strong>Disclaimer:</strong> SchemeSathi AI evaluates rules transparently for guidance only and does not guarantee government approval. Final eligibility is determined by the relevant government authority.
        </span>
      </div>

      {/* Form */}
      <form
        onSubmit={runCheck}
        className="hc-surface space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="ec-state" className="block text-xs font-bold text-navy-900">State / UT</label>
            <select
              id="ec-state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
            >
              <option value="">Select state</option>
              {INDIAN_STATES_AND_DISTRICTS.filter((s) => !s.state.startsWith('Other')).map((s) => (
                <option key={s.state} value={s.state}>{s.state}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ec-occupation" className="block text-xs font-bold text-navy-900">Occupation</label>
            <select
              id="ec-occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
            >
              {OCCUPATION_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>{o.label[language] || o.label.en}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ec-income" className="block text-xs font-bold text-navy-900">Annual Family Income (₹)</label>
            <input
              id="ec-income"
              type="number"
              min={0}
              value={annualIncome}
              onChange={(e) => setAnnualIncome(e.target.value)}
              placeholder="e.g. 250000"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="ec-age" className="block text-xs font-bold text-navy-900">Age (years)</label>
            <input
              id="ec-age"
              type="number"
              min={0}
              max={125}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 28"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="ec-gender" className="block text-xs font-bold text-navy-900">Gender (optional)</label>
            <select
              id="ec-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
            >
              <option value="">Prefer not to specify</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="ec-disability" className="block text-xs font-bold text-navy-900">Disability Status</label>
            <div className="mt-1 flex gap-2">
              <select
                id="ec-disability"
                value={disabilityStatus}
                onChange={(e) => setDisabilityStatus(e.target.value)}
                className="min-h-[42px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm"
              >
                <option value="none">None</option>
                <option value="locomotor">Locomotor</option>
                <option value="visual">Visual</option>
                <option value="hearing">Hearing</option>
                <option value="multiple">Multiple</option>
              </select>
              {disabilityStatus !== 'none' && (
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={disabilityPercentage}
                  onChange={(e) => setDisabilityPercentage(e.target.value)}
                  placeholder="%"
                  aria-label="Disability percentage"
                  className="min-h-[42px] w-20 rounded-xl border border-slate-300 bg-slate-50 px-2.5 text-sm"
                />
              )}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-navy-900">Relevant Beneficiary Categories (optional)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {BENEFICIARY_OPTIONS.map((b) => {
              const active = selectedGroups.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => toggleGroup(b.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-purple-50 hover:text-purple-800'
                  }`}
                >
                  {b.label[language] || b.label.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-extrabold text-white shadow-sm hover:bg-purple-700 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-cyan-300" />}
            <span>{loading ? 'Checking rules...' : 'Run Eligibility Check'}</span>
          </button>
        </div>
      </form>

      {error && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </div>
      )}

      {/* Summary Tabs */}
      {hasChecked && (
        <>
          <div className="flex flex-wrap gap-2.5">
            {[
              { id: 'all' as const, label: `All (${summary.total})` },
              { id: 'likely_eligible' as const, label: `Likely Eligible (${summary.likelyEligible})` },
              { id: 'additional_verification_required' as const, label: `Needs Verification (${summary.additionalVerification})` },
              { id: 'likely_not_eligible' as const, label: `Likely Not Eligible (${summary.likelyNotEligible})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  filterTab === tab.id
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-cyan-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleResults.map((item) => (
              <article
                key={item.scheme.id}
                className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {badgeForStatus(item.status)}
                      {item.scheme.verificationStatus !== 'verified_source' && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                          Sample Record
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 font-display text-lg font-extrabold text-navy-900">
                      <Link to={`/schemes/${item.scheme.slug}`} className="hover:text-royal-700">
                        {item.scheme.title[language] || item.scheme.title.en}
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {item.scheme.benefitSummary[language] || item.scheme.benefitSummary.en}
                    </p>
                  </div>

                  <div className="text-right text-xs font-bold text-slate-500">
                    {item.satisfiedCount} / {item.totalEvaluatedCount} rules met
                  </div>
                </div>

                {/* Rule-by-rule breakdown */}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.checks.map((c, idx) => (
                    <div
                      key={`${c.key}-${idx}`}
                      className={`flex items-start gap-2 rounded-xl px-3 py-2 text-xs ${
                        c.outcome === 'pass'
                          ? 'bg-emerald-50 text-emerald-900'
                          : c.outcome === 'fail'
                            ? 'bg-red-50 text-red-900'
                            : c.outcome === 'unknown'
                              ? 'bg-amber-50 text-amber-900'
                              : 'bg-sky-50 text-cyan-950'
                      }`}
                    >
                      {c.outcome === 'pass' ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : c.outcome === 'fail' ? (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                      ) : c.outcome === 'unknown' ? (
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      ) : (
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-700" />
                      )}
                      <div>
                        <p className="font-bold">{c.criterion[language] || c.criterion.en}</p>
                        <p className="mt-0.5 opacity-90">{c.reason[language] || c.reason.en}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs">
                  <div className="text-slate-600">
                    <strong>Docs required:</strong>{' '}
                    {item.requiredDocuments.map((d) => d.name[language] || d.name.en).join(', ')}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/schemes/${item.scheme.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3.5 py-2 font-bold text-white hover:bg-purple-700"
                    >
                      Details & Checklist <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={item.scheme.officialApplyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 font-bold text-navy-900 hover:bg-slate-50"
                    >
                      Official Portal <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
