import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkCheck,
  Clock,
  Sparkles,
  Search,
  User,
  ClipboardCheck,
  MessageSquare,
  ShieldAlert,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import type { EligibilityResultItem } from '../types/apiTypes';
import { SchemeDbCard } from '../components/schemes/SchemeDbCard';

export const DashboardPage: React.FC = () => {
  const { user, profile, savedSchemes, recentlyViewed } = useAuth();
  const { language } = useApp();
  const [recommendations, setRecommendations] = useState<EligibilityResultItem[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(true);

  useEffect(() => {
    let active = true;
    setLoadingRecs(true);
    api
      .checkEligibility({ profile: profile || {} })
      .then((res) => {
        if (!active) return;
        const prioritized = res.results.filter((r) => r.status !== 'likely_not_eligible').slice(0, 4);
        setRecommendations(prioritized);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingRecs(false);
      });
    return () => {
      active = false;
    };
  }, [profile]);

  const profileFields = [
    profile?.age,
    profile?.gender,
    profile?.state,
    profile?.annualIncome,
    profile?.occupation,
    profile?.educationLevel,
  ];
  const filledCount = profileFields.filter((v) => v !== null && v !== undefined && v !== '').length;
  const completionPct = Math.round((filledCount / profileFields.length) * 100);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-purple-900 p-7 text-white shadow-card sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Citizen Dashboard
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              Welcome back, {user?.name || 'Citizen'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-200">
              Your profile is <strong>{completionPct}% complete</strong>. Keep it updated for sharper eligibility matches and personalized document checklists.
            </p>
            <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-300 transition-all"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/find-schemes"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-extrabold text-navy-950 hover:bg-cyan-300"
            >
              <Search className="h-4 w-4" /> Search Schemes
            </Link>
            <Link
              to="/profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-bold text-white hover:bg-white/20"
            >
              <User className="h-4 w-4" /> Edit Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions & Summary */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          to="/results"
          className="hc-surface flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:border-cyan-300"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Eligibility Checker</p>
            <p className="font-display text-lg font-extrabold text-navy-900">
              {recommendations.filter((r) => r.status === 'likely_eligible').length} Likely Matches
            </p>
          </div>
        </Link>

        <Link
          to="/checklist"
          className="hc-surface flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:border-cyan-300"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
            <ClipboardCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Document Checklist</p>
            <p className="font-display text-lg font-extrabold text-navy-900">Track Docs</p>
          </div>
        </Link>

        <Link
          to="/assistant"
          className="hc-surface flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:border-cyan-300"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-royal-700">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Multilingual Assistant</p>
            <p className="font-display text-lg font-extrabold text-navy-900">Ask in EN/HI/MR</p>
          </div>
        </Link>

        <Link
          to="/scam-alert"
          className="hc-surface flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:border-cyan-300"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Scam Awareness</p>
            <p className="font-display text-lg font-extrabold text-navy-900">Check Message</p>
          </div>
        </Link>
      </section>

      {/* Profile Summary */}
      <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-extrabold text-navy-900">Profile Summary</h2>
          <Link to="/profile" className="text-sm font-bold text-royal-700 hover:underline">
            Update details →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <p className="text-xs text-slate-500">State</p>
            <p className="font-bold text-navy-900">{profile?.state || 'Not set'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Age</p>
            <p className="font-bold text-navy-900">{profile?.age ?? 'Not set'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Occupation</p>
            <p className="font-bold capitalize text-navy-900">
              {profile?.occupation ? profile.occupation.replace(/_/g, ' ') : 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Annual Income</p>
            <p className="font-bold text-navy-900">
              {profile?.annualIncome !== null && profile?.annualIncome !== undefined
                ? `₹${Number(profile.annualIncome).toLocaleString('en-IN')}`
                : 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Education</p>
            <p className="font-bold capitalize text-navy-900">
              {profile?.educationLevel ? profile.educationLevel.replace(/_/g, ' ') : 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Disability Status</p>
            <p className="font-bold capitalize text-navy-900">
              {profile?.disabilityStatus || 'none'}
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Schemes */}
      <section>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-extrabold text-navy-900">
            Recommended Government Schemes
          </h2>
          <Link to="/results" className="inline-flex items-center gap-1 text-sm font-bold text-purple-700 hover:underline">
            Full eligibility report <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loadingRecs ? (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-royal-600" />
            Evaluating schemes against your profile...
          </div>
        ) : (
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {recommendations.map((rec) => (
              <div key={rec.scheme.id} className="space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold shadow-sm ring-1 ring-slate-200">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      rec.status === 'likely_eligible' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  {rec.status === 'likely_eligible'
                    ? 'Likely eligible'
                    : 'Additional verification required'}
                </div>
                <SchemeDbCard scheme={rec.scheme} lang={language} compact />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Schemes & Recently Viewed */}
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-purple-700" />
            <h2 className="font-display text-lg font-extrabold text-navy-900">
              Saved Schemes ({savedSchemes.length})
            </h2>
          </div>
          {savedSchemes.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600">
              You have not bookmarked any schemes yet.{' '}
              <Link to="/find-schemes" className="font-bold text-royal-700 hover:underline">
                Browse schemes
              </Link>{' '}
              and click the bookmark icon to save them here.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {savedSchemes.map((s) => (
                <Link
                  key={s.id}
                  to={`/schemes/${s.scheme.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-purple-300 hover:bg-purple-50/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy-900">
                      {s.scheme.title[language] || s.scheme.title.en}
                    </p>
                    <p className="truncate text-xs text-slate-500">{s.scheme.code}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-cyan-700" />
            <h2 className="font-display text-lg font-extrabold text-navy-900">
              Recently Viewed ({recentlyViewed.length})
            </h2>
          </div>
          {recentlyViewed.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600">
              Schemes you inspect will automatically appear here for quick access.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentlyViewed.map((rv) => (
                <Link
                  key={rv.schemeId}
                  to={`/schemes/${rv.scheme.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-cyan-300 hover:bg-sky-50/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy-900">
                      {rv.scheme.title[language] || rv.scheme.title.en}
                    </p>
                    <p className="text-xs text-slate-500">
                      Viewed {new Date(rv.viewedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
