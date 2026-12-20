import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  Mic,
  MicOff,
  SlidersHorizontal,
  X,
  Loader2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import type { SchemeRecord } from '../types/apiTypes';
import { BENEFICIARY_OPTIONS, CATEGORY_OPTIONS } from '../data/categories';
import { INDIAN_STATES_AND_DISTRICTS } from '../data/indianStates';
import { SchemeDbCard } from '../components/schemes/SchemeDbCard';
import { isVoiceRecognitionSupported, startVoiceRecognition } from '../lib/voice';

export const FindSchemesPage: React.FC = () => {
  const { language } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [stateFilter, setStateFilter] = useState(searchParams.get('state') || 'all');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [beneficiary, setBeneficiary] = useState(searchParams.get('beneficiary') || 'all');
  const [level, setLevel] = useState(searchParams.get('level') || 'all');
  const [verification, setVerification] = useState(searchParams.get('verification') || 'all');

  const [schemes, setSchemes] = useState<SchemeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const stopVoiceRef = useRef<(() => void) | null>(null);

  const loadSchemes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.listSchemes({
        q: query,
        state: stateFilter,
        category,
        beneficiary,
        level,
        verification,
      });
      setSchemes(res.schemes || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch schemes from server.');
    } finally {
      setLoading(false);
    }
  }, [query, stateFilter, category, beneficiary, level, verification]);

  useEffect(() => {
    const timer = setTimeout(loadSchemes, 180);
    return () => clearTimeout(timer);
  }, [loadSchemes]);

  useEffect(() => {
    return () => {
      stopVoiceRef.current?.();
    };
  }, []);

  const handleVoiceToggle = () => {
    if (listening) {
      stopVoiceRef.current?.();
      setListening(false);
      return;
    }
    setVoiceNote('');
    if (!isVoiceRecognitionSupported()) {
      setVoiceNote(
        language === 'hi'
          ? 'आपके ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया नीचे बॉक्स में टाइप करके खोजें।'
          : language === 'mr'
            ? 'तुमच्या ब्राउझरमध्ये व्हॉइस इनपुट समर्थित नाही. कृपया खाली टाइप करून शोधा.'
            : 'Voice input is not supported in this browser. Please type your search query manually.'
      );
      return;
    }
    setListening(true);
    stopVoiceRef.current = startVoiceRecognition(language, {
      onInterim: (text) => setVoiceNote(`Listening: "${text}"`),
      onFinal: (text) => {
        setQuery(text);
        setVoiceNote(`Heard: "${text}"`);
      },
      onError: (msg) => {
        setVoiceNote(msg);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
  };

  const resetFilters = () => {
    setQuery('');
    setStateFilter('all');
    setCategory('all');
    setBeneficiary('all');
    setLevel('all');
    setVerification('all');
    setVoiceNote('');
  };

  const hasFilters =
    query ||
    stateFilter !== 'all' ||
    category !== 'all' ||
    beneficiary !== 'all' ||
    level !== 'all' ||
    verification !== 'all';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Scheme Discovery
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Explore Government Schemes
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search verified Central & State schemes by keyword, voice, category, beneficiary group, or state.
          </p>
        </div>

        <Link
          to="/results"
          className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl bg-gradient-to-r from-navy-900 to-purple-700 px-5 text-xs font-extrabold text-white shadow-sm hover:opacity-95"
        >
          <Sparkles className="h-4 w-4 text-cyan-300" /> Check My Eligibility
        </Link>
      </div>

      {/* Search + Voice + Filters */}
      <section className="hc-surface mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'hi'
                  ? 'योजना का नाम या कीवर्ड खोजें (जैसे किसान, छात्रवृत्ति, स्वास्थ्य)...'
                  : language === 'mr'
                    ? 'योजनेचे नाव किंवा शब्द शोधा (उदा. शेतकरी, शिष्यवृत्ती, आरोग्य)...'
                    : 'Search by scheme name or keyword (e.g. farmer, scholarship, health, PMJAY)...'
              }
              aria-label="Search government schemes"
              className="min-h-[48px] w-full rounded-2xl border border-slate-300 bg-slate-50 pl-11 pr-4 text-sm text-navy-900 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-200"
            />
          </div>

          <button
            type="button"
            onClick={handleVoiceToggle}
            className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-5 text-sm font-bold transition ${
              listening
                ? 'bg-red-600 text-white shadow-md'
                : 'border border-cyan-300 bg-cyan-50 text-cyan-900 hover:bg-cyan-100'
            }`}
          >
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span>
              {listening
                ? 'Stop Listening'
                : language === 'hi'
                  ? 'बोलकर खोजें'
                  : language === 'mr'
                    ? 'बोलून शोधा'
                    : 'Voice Search'}
            </span>
          </button>
        </div>

        {voiceNote && (
          <p role="status" className="mt-2.5 text-xs font-semibold text-cyan-800">
            {voiceNote}
          </p>
        )}

        <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Filters</span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold normal-case text-purple-700 hover:bg-purple-50"
            >
              <X className="h-3.5 w-3.5" /> Clear all
            </button>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-navy-900"
          >
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label[language] || c.label.en}
              </option>
            ))}
          </select>

          <select
            value={beneficiary}
            onChange={(e) => setBeneficiary(e.target.value)}
            aria-label="Filter by beneficiary type"
            className="min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-navy-900"
          >
            <option value="all">All Beneficiary Groups</option>
            {BENEFICIARY_OPTIONS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label[language] || b.label.en}
              </option>
            ))}
          </select>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            aria-label="Filter by state"
            className="min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-navy-900"
          >
            <option value="all">All States & UTs</option>
            {INDIAN_STATES_AND_DISTRICTS.filter((s) => !s.state.startsWith('Other')).map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            aria-label="Filter by Central or State level"
            className="min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-navy-900"
          >
            <option value="all">Central & State</option>
            <option value="CENTRAL">Central Govt. Schemes</option>
            <option value="STATE">State Govt. Schemes</option>
          </select>

          <select
            value={verification}
            onChange={(e) => setVerification(e.target.value)}
            aria-label="Filter by verification status"
            className="min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-navy-900"
          >
            <option value="all">All Verification Status</option>
            <option value="verified_source">Verified Official Only</option>
            <option value="sample_unverified">Sample / Unverified Only</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <div className="mt-6 flex items-center justify-between text-sm font-semibold text-slate-600">
        <span>
          {loading ? 'Loading schemes...' : `Showing ${schemes.length} scheme${schemes.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {error && (
        <div role="alert" className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="mt-8 flex items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white p-12 text-sm font-semibold text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-royal-600" />
          <span>Fetching government schemes from database...</span>
        </div>
      ) : schemes.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-navy-900">
            No schemes matched your current filters.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing one or more filters or using a broader search keyword.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-purple-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {schemes.map((scheme) => (
            <SchemeDbCard
              key={scheme.id}
              scheme={scheme}
              lang={language}
              onAuthRequired={() => navigate('/login', { state: { from: '/find-schemes' } })}
            />
          ))}
        </div>
      )}
    </div>
  );
};
